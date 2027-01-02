import { isNonempty } from '@/lib/Veracross/Empty';
import { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {
  label?: string;
  visible?: boolean | { value: unknown } | null;
}

export function Label({ visible = true, label, children }: Props) {
  if (!visible || (typeof visible === 'object' && !visible.value)) return null;

  return (
    <div>
      {isNonempty(label) && <div>{label}</div>}
      <div>{children}</div>
    </div>
  );
}
