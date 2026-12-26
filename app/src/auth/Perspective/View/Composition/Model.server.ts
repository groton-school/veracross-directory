import 'server-only';

import type { Role } from '@/Person/Role';
import type View from '../Schema';
import { isView } from '../Schema';
import Source from '../Source/Model.server';
import Schema, { isComposition } from './Schema';

export default class Composition implements Schema {
  #id?: string;
  #viewers: Role[];
  #subjects: Role[];
  #sources: Record<string, Source>;

  public get id() {
    return this.#id;
  }

  public get viewers() {
    return this.#viewers;
  }

  protected set viewers(viewers) {
    this.#viewers = viewers;
  }

  public get subjects() {
    return this.#subjects;
  }

  protected set subjects(subjects) {
    this.#subjects = subjects;
  }

  public get sources() {
    return this.#sources;
  }

  protected set sources(sources) {
    this.#sources = sources;
  }

  public get visible() {
    return Object.entries(this.sources).reduce(
      (v, [_, { visible }]) => v || visible,
      false
    );
  }

  private constructor({
    id,
    viewers,
    subjects,
    sources
  }: {
    id?: string;
    viewers: Role[];
    subjects: Role[];
    sources: Record<string, Source>;
  }) {
    this.#id = id;
    this.#viewers = viewers;
    this.#subjects = subjects;
    this.#sources = sources;
  }

  public static from({ id, viewer, subject, sources }: View): Composition;
  public static from({ viewers, subjects, sources }: Schema): Composition;
  public static from(data: View | Schema): Composition {
    if (isView(data)) {
      return Composition.fromSchema(data);
    } else if (isComposition(data)) {
      return Composition.fromCompositionSchema(data);
    }
    throw new Error('Could not match schema to provided data', {
      cause: { data }
    });
  }

  private static fromSchema({
    id,
    viewer,
    subject,
    sources
  }: View): Composition {
    return new Composition({
      id,
      viewers: [viewer],
      subjects: [subject],
      sources: Object.fromEntries(
        Object.entries(sources).map(([name, data]) => [name, Source.from(data)])
      )
    });
  }

  private static fromCompositionSchema(data: Schema): Composition {
    if (data instanceof this) {
      return data;
    }
    const { id, viewers, subjects, sources } = data;
    return new Composition({
      id,
      viewers,
      subjects,
      sources: Object.fromEntries(
        Object.entries(sources).map(([name, data]) => [name, Source.from(data)])
      )
    });
  }

  public merge(...others: Composition[]): Composition {
    return new Composition(
      others.reduce((merged, other) => {
        id: [this.id, merged.id].filter((id) => !!id).join('-');
        merged.viewers = [...new Set([...merged.viewers, ...other.viewers])];
        merged.subjects = [...new Set([...merged.subjects, ...other.subjects])];
        for (const [name, source] of Object.entries(other.sources)) {
          if (
            !(name in merged.sources) ||
            (other.sources[name].visible && !merged.sources[name].visible)
          ) {
            merged.sources[name] = other.sources[name];
          } else {
            merged.sources[name] = merged.sources[name].merge(
              other.sources[name]
            );
          }
        }
        return merged;
      })
    );
  }

  public toView(): View {
    const id = this.id;
    if (!id || this.viewers.length > 1 || this.subjects.length > 1) {
      throw new Error('View composition cannot be decomposed', { cause: this });
    }
    const [viewer] = this.viewers;
    const [subject] = this.subjects;
    return {
      id,
      viewer,
      subject,
      sources: Object.fromEntries(
        Object.entries(this.sources).map(([name, source]) => [
          name,
          source.toSchema()
        ])
      )
    };
  }

  public toSchema(): Schema {
    return {
      viewers: this.viewers,
      subjects: this.subjects,
      sources: Object.fromEntries(
        Object.entries(this.sources).map(([name, source]) => [
          name,
          source.toSchema()
        ])
      )
    };
  }
}
