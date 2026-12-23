import { NameFormats } from '@/Person/Schema';

interface Props {
  person: NameFormats;
  email: string | null;
}

export function Email({ person, email }: Props) {
  if (email) {
    return (
      <div>
        <a
          href={`mailto:${encodeURIComponent(
            `"${person.informal_name}"<`
          )}${email}${encodeURIComponent('>')}`}
        >
          <code>{email}</code>
        </a>
      </div>
    );
  }
}
