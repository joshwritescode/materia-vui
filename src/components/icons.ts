import { h, type FunctionalComponent, type StyleValue } from 'vue';

// Pixel-art carets shared by several components. Rows of [x, y, w, h].
type Rect = readonly [number, number, number, number];

const RIGHT: Rect[] = [
  [0, 0, 1, 9],
  [1, 1, 1, 7],
  [2, 2, 1, 5],
  [3, 3, 1, 3],
  [4, 4, 1, 1],
];
const LEFT: Rect[] = [
  [4, 0, 1, 9],
  [3, 1, 1, 7],
  [2, 2, 1, 5],
  [1, 3, 1, 3],
  [0, 4, 1, 1],
];
const DOWN: Rect[] = [
  [0, 0, 9, 1],
  [1, 1, 7, 1],
  [2, 2, 5, 1],
  [3, 3, 3, 1],
  [4, 4, 1, 1],
];

function pixelSvg(
  rects: Rect[],
  viewBox: string,
  width: number,
  height: number,
  extra: { class?: string; style?: StyleValue } = {},
) {
  return h(
    'svg',
    {
      viewBox,
      width,
      height,
      'shape-rendering': 'crispEdges',
      'aria-hidden': 'true',
      ...extra,
    },
    rects.map(([x, y, w, hh]) => h('rect', { x, y, width: w, height: hh, fill: 'currentColor' })),
  );
}

const SHADOW = { filter: 'drop-shadow(2px 2px 0 #000)' };

/** Right-pointing caret used by Accordion / Collapsible triggers. */
export const DisclosureCaret: FunctionalComponent = () =>
  pixelSvg(RIGHT, '0 0 6 9', 10, 15, { class: 'mako-accordion-caret' });

/** Down caret used by Select triggers. */
export const SelectCaret: FunctionalComponent = () => pixelSvg(DOWN, '0 0 9 6', 15, 10, { class: 'mako-select-caret' });

/** Shadowed step arrows used by Pagination and Calendar. */
export const ArrowLeft: FunctionalComponent = () => pixelSvg(LEFT, '0 0 6 9', 9, 13, { style: SHADOW });
export const ArrowRight: FunctionalComponent = () => pixelSvg(RIGHT, '0 0 6 9', 9, 13, { style: SHADOW });

/** Small down caret (NavigationMenu, DataTable sort); `flipped` rotates it 180deg. */
export const SmallCaret: FunctionalComponent<{
  width?: number;
  height?: number;
  flipped?: boolean;
  color?: string;
}> = (props) =>
  pixelSvg(DOWN, '0 0 9 6', props.width ?? 12, props.height ?? 8, {
    style: {
      ...SHADOW,
      color: props.color,
      transform: props.flipped ? 'rotate(180deg)' : undefined,
    },
  });
SmallCaret.props = ['width', 'height', 'flipped', 'color'];
