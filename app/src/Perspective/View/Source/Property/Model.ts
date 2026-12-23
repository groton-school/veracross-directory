import Schema from './Schema';

export default class Property implements Schema {
  private _name: string;
  private _label?: string;
  private _visible: boolean;

  public get name() {
    return this._name;
  }
  protected set name(name) {
    this._name = name;
  }

  public get label() {
    return this._label;
  }

  protected set label(label) {
    this._label = label;
  }

  public get visible() {
    return this._visible;
  }

  protected set visible(visible) {
    this._visible = visible;
  }

  private constructor({ name, label, visible = false }: Schema) {
    this._name = name;
    this._label = label;
    this._visible = visible;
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
