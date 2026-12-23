import { JSONObject } from '@battis/typescript-tricks';
import { Stack } from 'react-bootstrap';
import Schema from './Schema';
import Source from './Source/Component';

type Props = { view: Schema; example?: Record<string, JSONObject> };

export default function View({ view, example = {} }: Props) {
  const name = `${view.viewers.join('/')} viewing ${view.subjects.join('/')}`;
  return (
    <Stack>
      <h2>{name}</h2>
      {Object.keys(view.sources)
        .filter((name) => !(name in example))
        .map((name, i) => (
          <Source key={i} source={view.sources[name]} />
        ))}
      {Object.keys(example).map((name, i) => (
        <Source
          key={i}
          source={view.sources[name] || { name, properties: {} }}
          example={example[name]}
        />
      ))}
    </Stack>
  );
}
