import { PropsWithChildren } from 'react';

export function Centered({ children }: PropsWithChildren) {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      {children}
    </div>
  );
}
