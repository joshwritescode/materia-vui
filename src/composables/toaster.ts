import { shallowReactive, type VNodeChild } from 'vue';

export type ToastType = 'default' | 'success' | 'error' | 'info' | 'warning' | 'loading';

/** Toast text content: a string, a VNode, or a render function. */
export type ToastContent = string | VNodeChild | (() => VNodeChild);

export interface ToastAction<Content = ToastContent> {
  label: Content;
  onAction?: (event: MouseEvent) => void;
  /** Close the toast after the action runs (default: true). */
  dismiss?: boolean;
}

export interface ToastOptions<Content = ToastContent> {
  id?: string;
  title?: Content;
  description?: Content;
  type?: ToastType;
  /** Auto-dismiss delay in ms. `Infinity` keeps it open. */
  duration?: number;
  priority?: 'polite' | 'assertive';
  action?: ToastAction<Content>;
  data?: unknown;
  onDismiss?: () => void;
}

export interface Toast<Content = ToastContent> extends Omit<ToastOptions<Content>, 'id'> {
  id: string;
  type: ToastType;
  duration: number;
  priority: 'polite' | 'assertive';
}

type Message<Content> = Content | ToastOptions<Content>;
type PromiseMessage<Content, Value> = Message<Content> | ((value: Value) => Message<Content>);

function resolveMsg<Content, V>(m: PromiseMessage<Content, V> | undefined, v: V): Message<Content> | undefined {
  return typeof m === 'function' ? (m as (value: V) => Message<Content>)(v) : m;
}

export interface ToasterInstance<Content = ToastContent> {
  (message: Message<Content>, options?: ToastOptions<Content>): string;
  success: (message: Message<Content>, options?: ToastOptions<Content>) => string;
  error: (message: Message<Content>, options?: ToastOptions<Content>) => string;
  info: (message: Message<Content>, options?: ToastOptions<Content>) => string;
  warning: (message: Message<Content>, options?: ToastOptions<Content>) => string;
  loading: (message: Message<Content>, options?: ToastOptions<Content>) => string;
  promise<Value>(
    promise: Promise<Value> | (() => Promise<Value>),
    messages: {
      loading: Message<Content>;
      success?: PromiseMessage<Content, Value>;
      error?: PromiseMessage<Content, unknown>;
    },
    options?: ToastOptions<Content>,
  ): string;
  update: (id: string, options: Message<Content>) => boolean;
  dismiss(id?: string): void;
  /** Reactive list of visible toasts (oldest first). */
  readonly toasts: readonly Toast<Content>[];
}

let counter = 0;

const OPTION_KEYS: readonly (keyof ToastOptions)[] = [
  'id',
  'title',
  'description',
  'type',
  'duration',
  'priority',
  'action',
  'data',
  'onDismiss',
];

function isOptions<Content>(m: Message<Content>): m is ToastOptions<Content> {
  return (
    typeof m === 'object' &&
    m !== null &&
    !Array.isArray(m) &&
    !('__v_isVNode' in (m as object)) &&
    OPTION_KEYS.some((key) => key in (m as object))
  );
}

/** The duration and priority the caller set, as opposed to defaults filled in for the type. */
type Explicit = Pick<ToastOptions, 'duration' | 'priority'>;

/**
 * Create an imperative toast queue. Render it with `<Toaster :toaster="toaster" />`.
 *
 * ```ts
 * const toaster = createToaster()
 * toaster('Received "Sniper CR" !', { description: 'Added to inventory.' })
 * ```
 */
export function createToaster<Content = ToastContent>({
  duration: defaultDuration = 5000,
}: { duration?: number } = {}): ToasterInstance<Content> {
  const toasts = shallowReactive<Toast<Content>[]>([]);
  // Kept per toast id, so changing a toast's type only resets values the caller didn't choose.
  const explicit = new Map<string, Explicit>();

  const resolve = (type: ToastType, ex: Explicit) => ({
    duration: ex.duration ?? (type === 'loading' ? Infinity : defaultDuration),
    priority: ex.priority ?? (type === 'error' ? ('assertive' as const) : ('polite' as const)),
  });

  const normalize = (message: Message<Content>, options?: ToastOptions<Content>): ToastOptions<Content> =>
    isOptions(message) ? { ...message, ...options } : { title: message, ...options };

  function add(type: ToastType, message: Message<Content>, options?: ToastOptions<Content>): string {
    const opts = normalize(message, options);
    const id = opts.id ?? `mako-toast-${++counter}`;
    const ex: Explicit = { duration: opts.duration, priority: opts.priority };
    explicit.set(id, ex);
    const resolvedType = opts.type ?? type;
    const toast: Toast<Content> = { ...opts, id, type: resolvedType, ...resolve(resolvedType, ex) };
    const existing = toasts.findIndex((t) => t.id === id);
    if (existing >= 0) toasts.splice(existing, 1, toast);
    else toasts.push(toast);
    return id;
  }

  const toaster = ((message: Message<Content>, options?: ToastOptions<Content>) =>
    add('default', message, options)) as ToasterInstance<Content>;

  toaster.success = (m, o) => add('success', m, o);
  toaster.error = (m, o) => add('error', m, o);
  toaster.info = (m, o) => add('info', m, o);
  toaster.warning = (m, o) => add('warning', m, o);
  toaster.loading = (m, o) => add('loading', m, o);

  toaster.update = (id, options) => {
    const idx = toasts.findIndex((t) => t.id === id);
    if (idx < 0) return false;
    const prev = toasts[idx];
    const patch = normalize(options);
    const prevEx = explicit.get(id) ?? {};
    const ex: Explicit = {
      duration: patch.duration ?? prevEx.duration,
      priority: patch.priority ?? prevEx.priority,
    };
    explicit.set(id, ex);
    const type = patch.type ?? prev.type;
    toasts.splice(idx, 1, { ...prev, ...patch, id, type, ...resolve(type, ex) } as Toast<Content>);
    return true;
  };

  toaster.dismiss = (id?: string) => {
    let removed: Toast<Content>[];
    if (id === undefined) {
      removed = toasts.splice(0);
    } else {
      const idx = toasts.findIndex((t) => t.id === id);
      removed = idx >= 0 ? toasts.splice(idx, 1) : [];
    }
    removed.forEach((t) => {
      explicit.delete(t.id);
      t.onDismiss?.();
    });
  };

  toaster.promise = (promise, messages, options) => {
    const id = add('loading', messages.loading, options);
    const run = typeof promise === 'function' ? promise() : promise;
    // Replace the loading toast with the result, unless it was dismissed in the meantime.
    const settle = (type: 'success' | 'error', m: Message<Content> | undefined) => {
      if (!toasts.some((t) => t.id === id)) return;
      if (m !== undefined) add(type, m, { ...options, id });
      else toaster.dismiss(id);
    };
    run.then(
      (value) => settle('success', resolveMsg(messages.success, value)),
      (err) => settle('error', resolveMsg(messages.error, err)),
    );
    return id;
  };

  Object.defineProperty(toaster, 'toasts', { get: () => toasts });
  return toaster;
}
