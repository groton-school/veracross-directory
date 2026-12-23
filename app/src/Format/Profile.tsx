import { Identifier } from '@/lib/Identifier';
import NamePronunciation from '@/Person/NamePronunciation/Loader';
import Photo from '@/Person/Photo/Loader';
import { FormattedNames } from '@/Person/Schema/FormattedNames';
import { XProp } from '@/Person/Schema/XProp';
import { JSX, PropsWithChildren, Suspense } from 'react';
import { Stack } from 'react-bootstrap';

type Props = Identifier & {
  person: FormattedNames;
  alerts?: Promise<JSX.Element>;
} & PropsWithChildren;

export function Profile({ alerts, children, ...props }: Props) {
  return (
    <Stack direction="vertical" gap={3}>
      <Stack direction="horizontal" gap={2}>
        <Suspense>
          <Photo {...props} size={3} />
        </Suspense>
        <h1>{props.person[XProp.FormalName]}</h1>
        <Suspense>
          <NamePronunciation {...props} size={1.5} />
        </Suspense>
        {alerts ? <Suspense>{alerts}</Suspense> : null}
      </Stack>
      {children}
    </Stack>
  );
}
