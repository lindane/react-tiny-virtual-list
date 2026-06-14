export enum ALIGNMENT {
  AUTO = 'auto',
  START = 'start',
  CENTER = 'center',
  END = 'end',
}

export enum DIRECTION {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical',
}

export enum SCROLL_CHANGE_REASON {
  OBSERVED = 'observed',
  REQUESTED = 'requested',
}

export const scrollProp = {
  [DIRECTION.VERTICAL]: 'scrollTop',
  [DIRECTION.HORIZONTAL]: 'scrollLeft',
};

export const sizeProp = {
  [DIRECTION.VERTICAL]: 'height',
  [DIRECTION.HORIZONTAL]: 'width',
};

export const positionProp = {
  [DIRECTION.VERTICAL]: 'top',
  [DIRECTION.HORIZONTAL]: 'left',
};

export const marginProp = {
  [DIRECTION.VERTICAL]: 'marginTop',
  [DIRECTION.HORIZONTAL]: 'marginLeft',
};

export const oppositeMarginProp = {
  [DIRECTION.VERTICAL]: 'marginBottom',
  [DIRECTION.HORIZONTAL]: 'marginRight',
};

/**
 * Resolves the numeric container size from props based on the scroll direction.
 * Parses string values (e.g. "400") to numbers. Returns 0 if the value is not
 * a finite number (e.g. "100%", "auto", undefined).
 */
export function getContainerSize(
  props: {height?: number | string; width?: number | string},
  scrollDirection: DIRECTION = DIRECTION.VERTICAL,
): number {
  const value = props[sizeProp[scrollDirection]];

  if (value == null) {
    return 0;
  }

  const parsed = typeof value === 'string' ? parseFloat(value) : value;

  return Number.isFinite(parsed) ? parsed : 0;
}
