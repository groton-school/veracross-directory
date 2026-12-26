'use client';

import { createContext, PropsWithChildren, useContext } from 'react';

type Scale = {
  /** Size of the element in ems */
  size?: number;

  /** Width of the element in ems */
  width?: number;

  /** Height of the element in ems */
  height?: number;

  /** Aspect ratio of the element */
  aspectRatio?: number;
};

const context = createContext<Scale>({ height: 1 });

/**
 * ```tsx
 * <myElement style={useScale()} />
 * ```
 * @returns Height and width style properties
 */
export function useScale() {
  const perspective = useContext(context);
  if (!perspective) {
    throw new Error('usePerspective must be used within Perspective');
  }
  let { size, width, height = 1, aspectRatio } = perspective;
  if (size) {
    height = size;
    width = size;
  }
  if (aspectRatio) {
    width = height * aspectRatio;
  }
  return {
    height: `${height}em`,
    width: `${width || height}em`
  };
}

export default function Scale({
  children,
  ...scale
}: PropsWithChildren<Scale>) {
  return <context.Provider value={scale}>{children}</context.Provider>;
}
