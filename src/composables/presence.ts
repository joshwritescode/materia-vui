import { h, Transition, TransitionGroup, type FunctionalComponent } from 'vue';

/*
 * The materia CSS animates popups with Base-UI-style `[data-starting-style]` and
 * `[data-ending-style]` attributes plus a CSS `transition`. These Transition hooks
 * reproduce that contract on top of Vue's <Transition>/<TransitionGroup>.
 */

function toMs(s: string): number[] {
  return s
    .split(',')
    .map((part) => {
      const v = part.trim();
      if (!v) return 0;
      return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
    })
    .filter((n) => !Number.isNaN(n));
}

function maxTransitionMs(el: Element): number {
  if (typeof getComputedStyle === 'undefined') return 0;
  const style = getComputedStyle(el);
  const durations = toMs(style.transitionDuration || '');
  const delays = toMs(style.transitionDelay || '');
  let max = 0;
  durations.forEach((d, i) => {
    max = Math.max(max, d + (delays[i] ?? delays[0] ?? 0));
  });
  return max;
}

function whenTransitionEnds(el: Element, done: () => void) {
  const ms = maxTransitionMs(el);
  if (ms <= 0) {
    done();
    return;
  }
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    el.removeEventListener('transitionend', onEnd);
    clearTimeout(timer);
    done();
  };
  const onEnd = (e: Event) => {
    if (e.target === el) finish();
  };
  el.addEventListener('transitionend', onEnd);
  const timer = setTimeout(finish, ms + 50);
}

const nextFrame = (cb: () => void) => {
  if (typeof requestAnimationFrame === 'undefined') cb();
  else requestAnimationFrame(() => requestAnimationFrame(cb));
};

export const presenceHooks = {
  css: false,
  onBeforeEnter(el: Element) {
    el.setAttribute('data-starting-style', '');
  },
  onEnter(el: Element, done: () => void) {
    nextFrame(() => {
      el.removeAttribute('data-starting-style');
      whenTransitionEnds(el, done);
    });
  },
  onEnterCancelled(el: Element) {
    el.removeAttribute('data-starting-style');
  },
  onLeave(el: Element, done: () => void) {
    el.removeAttribute('data-starting-style');
    el.setAttribute('data-ending-style', '');
    whenTransitionEnds(el, done);
  },
  onAfterLeave(el: Element) {
    el.removeAttribute('data-ending-style');
  },
};

/** <Transition> that drives `data-starting-style` / `data-ending-style`. */
export const MakoTransition: FunctionalComponent = (_, { slots }) => h(Transition, presenceHooks, slots);

/** <TransitionGroup> variant (used by the toast region). */
export const MakoTransitionGroup: FunctionalComponent<{ tag?: string }> = (props, { slots, attrs }) =>
  h(TransitionGroup, { ...attrs, ...presenceHooks, tag: props.tag ?? 'div', moveClass: undefined }, slots);
MakoTransitionGroup.props = ['tag'];
