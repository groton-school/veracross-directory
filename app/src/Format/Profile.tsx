'use client';

import Scale from '@/Format/Scale';
import { usePerson } from '@/Person/Context';
import NamePronunciation from '@/Person/NamePronunciation/Component';
import Photo from '@/Person/Photo/Component';
import { XProp } from '@/Person/Schema/XProp';
import { JSX, PropsWithChildren } from 'react';
import Stack from 'react-bootstrap/Stack';

type Props = {
  alerts?: JSX.Element;
} & PropsWithChildren;

export function Profile({ alerts, children }: Props) {
  const { person } = usePerson();
  return (
    <Stack direction="vertical" gap={3}>
      <Stack direction="horizontal" gap={2}>
        <Scale size={3}>
          <Photo />
        </Scale>
        <h1>{person[XProp.FormalName]?.value}</h1>
        <Scale size={1.5}>
          <NamePronunciation />
        </Scale>
        {alerts || null}
      </Stack>
      {children}
    </Stack>
  );
}
