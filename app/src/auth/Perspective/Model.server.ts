import 'server-only';

import { Role } from '@/Person/Role';
import Schema from './Schema';
import Composition from './View/Composition/Model.server';

export default class Perspective implements Schema {
  #subjects: Partial<Record<Role, Composition>>;

  public get subjects() {
    return this.#subjects;
  }

  public constructor(public readonly viewer: Role[]) {
    this.#subjects = {};
  }

  public static from({ viewer, subjects }: Schema) {
    const perspective = new Perspective(viewer);
    perspective.#subjects = Object.fromEntries(
      Object.entries(subjects)
        .map(([name, data]) => (data ? [name, Composition.from(data)] : null))
        .filter((entry) => !!entry)
    );
  }

  public add(view: Composition) {
    const { subject } = view.toView();
    if (this.subjects[subject]) {
      this.subjects[subject] = this.subjects[subject].merge(view);
    } else {
      this.subjects[subject] = view;
    }
  }

  public toSchema(): Schema {
    return {
      viewer: this.viewer,
      subjects: Object.fromEntries(
        Object.entries(this.subjects)
          .map(([subject, view]) => (view ? [subject, view?.toSchema()] : null))
          .filter((entry) => !!entry)
      )
    };
  }
}
