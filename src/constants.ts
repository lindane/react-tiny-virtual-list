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
 * Base zIndex for sticky items. Each sticky item receives
 * STICKY_Z_INDEX_BASE + its positional rank in the sorted stickyIndices array,
 * ensuring that later (higher-index) sticky items visually stack above earlier ones.
 */
export const STICKY_Z_INDEX_BASE = 1;

/**
 * Returns the zIndex for a sticky item given its rank (0-based position)
 * within the sorted sticky indices array.
 */
export function getStickyZIndex(rank: number): number {
  return STICKY_Z_INDEX_BASE + rank;
}
