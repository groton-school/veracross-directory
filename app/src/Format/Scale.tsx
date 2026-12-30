'use client';

import { createContext, PropsWithChildren, useContext } from 'react';

type Value = {
  /** Size of the element in ems */
  size?: number;

  /** Width of the element in ems */
  width?: number;

  /** Height of the element in ems */
  height?: number;

  /** Aspect ratio of the element */
  aspectRatio?: number;
};

const scale = createContext<Value>({ height: 1 });

/**
 * ```tsx
 * <myElement style={useScale()} />
 * ```
 * @returns Height and width style properties
 */
export function useScale() {
  const context = useContext(scale);
  if (!context) {
    throw new Error('useScale must be used within Scale');
  }
  let { size, width, height = 1, aspectRatio } = context;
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
  ...value
}: PropsWithChildren<Value>) {
  return <scale.Provider value={value}>{children}</scale.Provider>;
}
