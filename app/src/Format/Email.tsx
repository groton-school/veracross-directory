import { FormattedNames } from '@/Person/Schema/FormattedNames';
import { XProp } from '@/Person/Schema/XProp';

interface Props {
  person: FormattedNames;
  email: string | null;
}

export function Email({ person, email }: Props) {
  if (email) {
    return (
      <div>
        <a
          href={`mailto:${encodeURIComponent(
            `"${person[XProp.InformalName]}"<`
          )}${email}${encodeURIComponent('>')}`}
        >
          <code>{email}</code>
        </a>
      </div>
    );
  }
}
