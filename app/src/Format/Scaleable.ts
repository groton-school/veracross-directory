export interface Scaleable {
  /** size of the element in ems */
  size?: number;
}

// TODO override to allow for different aspect ratios?
// Issue URL: https://github.com/groton-school/veracross-directory/issues/20
export function scaleTo(size: number = 1) {
  return {
    height: `${size}em`,
    width: `${size}em`
  };
}
