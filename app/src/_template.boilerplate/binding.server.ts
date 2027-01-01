import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { ArrayElement } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';

export const binding = {
  label: 'Boilerplate',
  name: Veracross.Data.Directory.Student.LIST_SCOPE
} satisfies Binding<
  ArrayElement<Veracross.Data.Directory.Student.StudentExpandedCollection>
>;

export { binding as default };
