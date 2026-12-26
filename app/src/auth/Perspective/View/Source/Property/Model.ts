import 'server-only';

import type Schema from './Schema';

export default class Property implements Schema {
  #name: string;
  #label?: string | null;
  #visible: boolean;

  public get name() {
    return this.#name;
  }
  protected set name(name) {
    this.#name = name;
  }

  public get label() {
    return this.#label;
  }

  protected set label(label) {
    this.#label = label;
  }

  public get visible() {
    return this.#visible;
  }

  protected set visible(visible) {
    this.#visible = visible;
  }

  private constructor({ name, label, visible = false }: Schema) {
    this.#name = name;
    this.#label = label;
    this.#visible = visible;
  }

  public static from(data: Schema): Property {
    if (data instanceof Property) {
      return data;
    }
    return new Property(data);
  }

  public toSchema(): Schema {
    return { name: this.name, label: this.label, visible: this.visible };
  }
}
