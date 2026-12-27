import 'server-only';

import type Composition from '../Composition/Schema.server';
import type View from '../Schema';

export function compose({ id, viewer, subject, sources }: View): Composition {
  return { ids: [id], viewers: [viewer], subjects: [subject], sources };
}
