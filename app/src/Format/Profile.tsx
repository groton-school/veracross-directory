import { Identifier } from '@/lib/Identifier';
import { usePerson } from '@/Person/Context';
import NamePronunciation from '@/Person/NamePronunciation/Loader';
import Photo from '@/Person/Photo/Loader';
import { XProp } from '@/Person/Schema/XProp';
import { JSX, PropsWithChildren, Suspense } from 'react';
import { Stack } from 'react-bootstrap';

type Props = Identifier & {
  alerts?: Promise<JSX.Element>;
} & PropsWithChildren;

export function Profile({ alerts, children, id }: Props) {
  const { person } = usePerson();
  return (
    <Stack direction="vertical" gap={3}>
      <Stack direction="horizontal" gap={2}>
        <Suspense>
          <Photo id={id} size={3} />
        </Suspense>
        <h1>{person[XProp.FormalName]}</h1>
        <Suspense>
          <NamePronunciation id={id} size={1.5} />
        </Suspense>
        {alerts ? <Suspense>{alerts}</Suspense> : null}
      </Stack>
      {children}
    </Stack>
  );
}
