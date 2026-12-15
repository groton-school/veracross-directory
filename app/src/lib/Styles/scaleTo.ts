export interface Scaleable {
  /** size of the element in ems */
  size?: number;
}

// TODO override to allow for different aspect ratios?
export function scaleTo(size: number = 1) {
  return {
    height: `${size}em`,
    width: `${size}em`
  };
}
