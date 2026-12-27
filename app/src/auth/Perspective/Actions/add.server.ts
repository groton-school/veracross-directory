import 'server-only';

import type Perspective from '../Schema.server';
import { compose } from '../View/Actions/compose.server';
import { merge } from '../View/Composition/Actions/merge.server';
import type View from '../View/Schema';

export function add(perspective: Perspective, view: View) {
  const { viewer, subject } = view;
  if (!perspective.viewers.includes(viewer)) {
    perspective.viewers.push(viewer);
  }
  perspective.subjects[subject] = merge(
    compose(view),
    perspective.subjects[subject]
  );
}
