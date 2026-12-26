import 'server-only';

import { map } from './map.server';
import Property from './Property/Model';
import type Schema from './Schema';

export default class Source implements Schema {
  #name: string;
  #label?: string;
  #properties: Record<string, Property>;
  #exampleId?: number | null;

  public get name() {
    return this.#name;
  }

  protected set name(name) {
    this.#name = name;
  }

  public get label() {
    return this.#label;
  }

  public get properties() {
    return this.#properties;
  }

  protected set properties(properties) {
    this.#properties = properties;
  }

  public get exampleId() {
    return this.#exampleId;
  }

  public get visible() {
    return Object.entries(this.properties).reduce(
      (v, [_, { visible }]) => v || visible,
      false
    );
  }

  private constructor({ name, exampleId, properties }: Schema) {
    this.#name = name;
    this.#label = map[name]?.label;
    this.#exampleId = exampleId;
    this.#properties = Object.fromEntries(
      Object.entries(properties).map(([name, data]) => [
        name,
        Property.from(data)
      ])
    );
  }

  public static from(data: Schema): Source {
    if (data instanceof Source) {
      return data;
    }
    return new Source(data);
  }

  public merge(...others: Source[]): Source {
    return new Source(
      others
        .filter((other) => other.name === this.name)
        .reduce((merged, other) => {
          for (const [name, field] of Object.entries(other.properties)) {
            if (
              !(name in merged.properties) ||
              (other.properties[name].visible &&
                !merged.properties[name].visible)
            ) {
              merged.properties[name] = structuredClone(other.properties[name]);
            }
          }
          return merged;
        }, structuredClone(this))
    );
  }

  public toSchema(): Schema {
    return {
      name: this.name,
      label: this.label,
      exampleId: this.exampleId,
      properties: Object.fromEntries(
        Object.entries(this.properties).map(([name, property]) => [
          name,
          property.toSchema()
        ])
      )
    };
  }
}
