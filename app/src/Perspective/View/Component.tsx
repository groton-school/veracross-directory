'use client';

import { Accordion, Stack } from 'react-bootstrap';
import Schema from './Schema';
import Source from './Source/Component';

type Props = { view: Schema };

export default function View({ view }: Props) {
  const name = `${view.viewers.join('/')} viewing ${view.subjects.join('/')}`;
  const [first] = Object.keys(view.sources);
  return (
    <Stack>
      <h2>{name}</h2>
      <Accordion defaultActiveKey={first}>
        {Object.entries(view.sources).map(([name, source], i) => (
          <Source key={i} source={source} />
        ))}
      </Accordion>
    </Stack>
  );
}
