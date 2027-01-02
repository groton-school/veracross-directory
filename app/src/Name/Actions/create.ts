import { isNonempty } from '@/lib/Veracross/Empty';
import Person from '@/Person/Schema';
import type Name from '../Schema';

const UseTemplate = '...';
type Format = 'nick_name' | 'informal_name' | 'formal_name';
type Token = typeof UseTemplate | 'nick_name' | string | null;

export type Options = Partial<Record<Format, Token[]>>;

export function create(data: Person, options: Options = {}): Name {
  const name_prefix = data.name_prefix?.value.description ?? null;
  const first_name = data.first_name?.value ?? null;
  const preferred_name = data.preferred_name?.value ?? null;
  const middle_name = data.middle_name?.value ?? null;
  const last_name = data.last_name?.value ?? null;
  const name_suffix = data.name_suffix?.value.description ?? null;
  const graduation_year =
    'graduation_year' in data ? (data.graduation_year?.value ?? null) : null;

  const name: Name = {
    name_prefix,
    first_name,
    preferred_name,
    middle_name,
    last_name,
    name_suffix,
    graduation_year,
    nick_name: '',
    informal_name: '',
    formal_name: ''
  };

  const template: Record<Format, Token[]> = {
    nick_name: [preferred_name || first_name || last_name],
    informal_name: ['nick_name', last_name],
    formal_name: [
      name_prefix,
      first_name,
      preferred_name ? `“${preferred_name}”` : null,
      last_name,
      name_suffix,
      graduation_year ? `‘${graduation_year % 100}` : null
    ]
  };

  function parse(key: Format) {
    const format = options[key] || template[key];
    for (
      let i = format.indexOf(UseTemplate);
      i >= 0;
      i = format.indexOf(UseTemplate)
    ) {
      format.splice(i, 1, ...template[key]);
    }
    return format
      .map((token) =>
        !!token && token in name ? name[token as keyof typeof name] : token
      )
      .filter(isNonempty)
      .join(' ')
      .trim();
  }

  (Object.keys(template) as Format[]).forEach(
    (key) => (name[key] = parse(key))
  );

  return name;
}
