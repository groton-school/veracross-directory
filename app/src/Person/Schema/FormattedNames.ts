import { isNonempty } from '@/lib/Veracross/Empty';
import { VCPerson } from './Person';
import { XProp } from './XProp';

export interface FormattedNames {
  [XProp.NickName]: string;
  [XProp.FormalName]: string;
  [XProp.InformalName]: string;
}

const UseTemplate = '...';
type Format = XProp.NickName | XProp.FormalName | XProp.InformalName;
type Token =
  typeof UseTemplate | keyof VCPerson | XProp.NickName | string | null;

export function formatNames<T extends VCPerson>(
  person: T | undefined,
  options: Partial<Record<Format, Token[]>> = {}
): (T & FormattedNames) | undefined {
  if (person === undefined) {
    return undefined;
  }

  const template: Record<Format, Token[]> = {
    [XProp.NickName]: [person.preferred_name || person.first_name],
    [XProp.InformalName]: [XProp.NickName, person.last_name],
    [XProp.FormalName]: [
      person.name_prefix.description,
      person.first_name,
      person.preferred_name ? `“${person.preferred_name}”` : null,
      person.last_name,
      person.name_suffix.description
    ]
  };

  function parse(key: Format) {
    if (person) {
      let format = options[key];
      if (!format) {
        format = template[key];
      }
      for (
        let i = format.indexOf(UseTemplate);
        i >= 0;
        i = format.indexOf(UseTemplate)
      ) {
        format.splice(i, 1, ...template[key]);
      }
      Object.assign(person, {
        [key]: format
          .map((token) =>
            !!token && token in person ? person[token as keyof VCPerson] : token
          )
          .filter(isNonempty)
          .join(' ')
          .trim()
      });
    } else {
      throw new Error('Cannot parse name format: person undefined', {
        cause: { person, options, template }
      });
    }
  }

  Object.keys(template).forEach((key) => parse(key as Format));

  return person as T & FormattedNames;
}
