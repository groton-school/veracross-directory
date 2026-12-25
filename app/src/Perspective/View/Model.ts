import 'server-only';

import type { Role } from '@/Role';
import type Schema from './Schema';
import Source from './Source/Model';

export default class View {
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

  public static from({ id, viewer, subject, sources }: Schema): View {
    return new View({
      id,
      viewers: [viewer],
      subjects: [subject],
      sources: Object.fromEntries(
        Object.entries(sources).map(([name, data]) => [name, Source.from(data)])
      )
    });
  }

  public merge(...others: View[]): View {
    return new View(
      others.reduce((merged, other) => {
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

  public toSchema(): Schema {
    const id = this.id;
    if (!id || this.viewers.length > 1 || this.subjects.length > 1) {
      throw new Error('Synthetic view cannot be saved', { cause: this });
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
}
