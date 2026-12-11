import {
  defineComponent,
  inject,
  onBeforeUnmount,
  provide,
  reactive,
  ref,
  watch,
  watchEffect,
  type InjectionKey,
} from 'vue';
import { SOUND_MP3_BASE64, type SoundName } from './sound-data';

export type { SoundName };

export interface SoundContextValue {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  volume: number;
  setVolume: (volume: number) => void;
  play: (sound: SoundName) => void;
}

const NOOP_CONTEXT: SoundContextValue = reactive({
  enabled: false,
  setEnabled: () => {},
  volume: 0.38,
  setVolume: () => {},
  play: () => {},
});

const SoundKey: InjectionKey<SoundContextValue> = Symbol('MakoSound');

// Singleton Web Audio engine shared across the app for 0ms polyphonic playback.
let sharedCtx: AudioContext | null = null;
const bufferCache = new Map<SoundName, AudioBuffer>();
const pendingDecodes = new Map<SoundName, Promise<AudioBuffer | null>>();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function base64ToArrayBuffer(b64: string): ArrayBuffer {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function loadBuffer(ctx: AudioContext, name: SoundName): Promise<AudioBuffer | null> {
  const cached = bufferCache.get(name);
  if (cached) return Promise.resolve(cached);
  const inflight = pendingDecodes.get(name);
  if (inflight) return inflight;

  const promise = new Promise<AudioBuffer | null>((resolve) => {
    try {
      ctx
        .decodeAudioData(base64ToArrayBuffer(SOUND_MP3_BASE64[name]))
        .then((decoded) => {
          bufferCache.set(name, decoded);
          pendingDecodes.delete(name);
          resolve(decoded);
        })
        .catch(() => {
          pendingDecodes.delete(name);
          resolve(null);
        });
    } catch {
      pendingDecodes.delete(name);
      resolve(null);
    }
  });
  pendingDecodes.set(name, promise);
  return promise;
}

// Module-level active player so imperative helpers (e.g. createToaster) can trigger sounds too.
let activePlay: ((sound: SoundName) => void) | null = null;

/** Imperatively play a sound using the active SoundProvider (safe no-op if disabled or unmounted). */
export function playSound(sound: SoundName): void {
  activePlay?.(sound);
}

const CURSOR_SELECTOR = [
  '.mako-list-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-menu-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-select-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-combobox-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-tabs-tab:not(:disabled)',
  '.mako-menubar-trigger:not(:disabled)',
  '.mako-accordion-trigger:not(:disabled)',
  '.mako-collapsible-trigger:not(:disabled)',
  '.mako-pagination-btn:not(:disabled):not([data-disabled])',
  '.mako-calendar-day:not(:disabled)',
  '.mako-calendar-nav:not(:disabled)',
  '.mako-navmenu-trigger:not(:disabled)',
  '.mako-navmenu-link',
  '.mako-radio:not([data-disabled])',
  '.mako-button:not(:disabled)',
].join(', ');

export const SoundProvider = defineComponent({
  name: 'SoundProvider',
  props: {
    /** Controlled enabled state (use with `v-model:enabled`). */
    enabled: { type: Boolean, default: undefined },
    /** Uncontrolled initial enabled state (default: true). */
    defaultEnabled: { type: Boolean, default: true },
    /** Master volume from 0 to 1 (default: 0.38). */
    volume: { type: Number, default: 0.38 },
    /** Play the cursor blip automatically on hover/focus of interactive items (default: true). */
    autoCursorSound: { type: Boolean, default: true },
  },
  emits: {
    'update:enabled': (_enabled: boolean) => true,
  },
  setup(props, { emit, slots }) {
    const uncontrolledEnabled = ref(props.defaultEnabled);
    const volume = ref(props.volume);
    watch(
      () => props.volume,
      (v) => (volume.value = v),
    );
    const isEnabled = () => props.enabled ?? uncontrolledEnabled.value;

    const lastPlayedAt: Partial<Record<SoundName, number>> = {};
    let lastActionAt = 0;
    let lastConfirmAt = 0;

    const play = (sound: SoundName) => {
      if (!isEnabled()) return;
      const now = performance.now();

      // Suppress cursor blips for 180ms after any non-cursor action sound
      // (prevents focus-trap / focus-restore / popup-under-pointer double sounds).
      if (sound === 'cursor' && now - lastActionAt < 180) return;
      // Suppress cancel for 150ms after a confirm/save/toggle action
      // (prevents a menu/dialog close from playing cancel right after selecting an item).
      if (sound === 'cancel' && now - lastConfirmAt < 150) return;

      const minGap = sound === 'cursor' ? 45 : 35;
      if (now - (lastPlayedAt[sound] ?? 0) < minGap) return;
      lastPlayedAt[sound] = now;

      if (sound !== 'cursor') lastActionAt = now;
      if (sound === 'confirm' || sound === 'save' || sound === 'toggleOn' || sound === 'toggleOff') {
        lastConfirmAt = now;
      }

      const ctx = getAudioContext();
      if (!ctx) return;
      // Never queue hover blips into a suspended context (they'd all fire at once on first click).
      if (ctx.state !== 'running' && sound === 'cursor') return;

      const playBuffer = (buf: AudioBuffer) => {
        if (ctx.state !== 'running') return;
        try {
          const src = ctx.createBufferSource();
          const gain = ctx.createGain();
          gain.gain.value = Math.max(0, Math.min(1, volume.value));
          src.buffer = buf;
          src.connect(gain);
          gain.connect(ctx.destination);
          src.start(0);
        } catch {
          // Ignore playback errors
        }
      };

      const trigger = () => {
        const cached = bufferCache.get(sound);
        if (cached) playBuffer(cached);
        else
          void loadBuffer(ctx, sound).then((buf) => {
            if (buf && isEnabled()) playBuffer(buf);
          });
      };

      if (ctx.state === 'suspended') {
        ctx
          .resume()
          .then(() => {
            if (isEnabled()) trigger();
          })
          .catch(() => {});
      } else {
        trigger();
      }
    };

    const setEnabled = (next: boolean) => {
      if (props.enabled === undefined) uncontrolledEnabled.value = next;
      emit('update:enabled', next);
    };

    const context: SoundContextValue = reactive({
      enabled: isEnabled(),
      setEnabled,
      volume: volume.value,
      setVolume: (v: number) => {
        volume.value = v;
      },
      play,
    });
    watchEffect(() => {
      context.enabled = isEnabled();
      context.volume = volume.value;
    });
    provide(SoundKey, context);

    // Register imperative player for non-component helpers (e.g. createToaster).
    activePlay = play;
    onBeforeUnmount(() => {
      if (activePlay === play) activePlay = null;
    });

    // Pre-decode all buffers once enabled, and resume the AudioContext on the first user gesture.
    watchEffect((onCleanup) => {
      if (typeof window === 'undefined' || !isEnabled()) return;
      const ctx = getAudioContext();
      if (ctx) {
        (Object.keys(SOUND_MP3_BASE64) as SoundName[]).forEach((name) => {
          void loadBuffer(ctx, name);
        });
      }
      const events = ['click', 'pointerdown', 'keydown'] as const;
      const remove = () => events.forEach((e) => window.removeEventListener(e, unlock, true));
      const unlock = () => {
        const c = getAudioContext();
        if (!c) return;
        c.resume()
          .then(() => {
            if (c.state === 'running') remove();
          })
          .catch(() => {});
      };
      events.forEach((e) => window.addEventListener(e, unlock, true));
      onCleanup(remove);
    });

    // Automatic cursor blip on hover/focus of interactive items.
    watchEffect((onCleanup) => {
      if (typeof document === 'undefined' || !isEnabled() || !props.autoCursorSound) return;
      let lastTarget: Element | null = null;

      const handlePointerOver = (e: Event) => {
        const target = e.target;
        if (!(target instanceof Element)) return;
        const match = target.closest(CURSOR_SELECTOR);
        if (!match || match === lastTarget) return;
        lastTarget = match;
        play('cursor');
      };
      const handleFocusIn = (e: Event) => {
        const target = e.target;
        if (!(target instanceof Element)) return;
        const match = target.closest(CURSOR_SELECTOR);
        if (!match || match === lastTarget) return;
        // Only blip on genuine keyboard focus, never on mouse click or programmatic focus traps.
        try {
          if (!match.matches(':focus-visible')) return;
        } catch {
          return;
        }
        lastTarget = match;
        play('cursor');
      };
      const handleLeave = (e: Event) => {
        // Forget the item only when the pointer leaves it. pointerout also fires when the
        // pointer moves between the item and its own children (an icon, a label).
        if (!lastTarget || !(e.target instanceof Node) || !lastTarget.contains(e.target)) return;
        const next = (e as PointerEvent).relatedTarget;
        if (next instanceof Node && lastTarget.contains(next)) return;
        lastTarget = null;
      };

      document.addEventListener('pointerover', handlePointerOver, true);
      document.addEventListener('focusin', handleFocusIn, true);
      document.addEventListener('pointerout', handleLeave, true);
      onCleanup(() => {
        document.removeEventListener('pointerover', handlePointerOver, true);
        document.removeEventListener('focusin', handleFocusIn, true);
        document.removeEventListener('pointerout', handleLeave, true);
      });
    });

    return () => slots.default?.();
  },
});

export type SoundProviderProps = {
  enabled?: boolean;
  defaultEnabled?: boolean;
  volume?: number;
  autoCursorSound?: boolean;
};

/**
 * Access the nearest SoundProvider. Returns a reactive object; read `sound.enabled`
 * rather than destructuring if you need reactivity.
 */
export function useSound(): SoundContextValue {
  return inject(SoundKey, NOOP_CONTEXT);
}
