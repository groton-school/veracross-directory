import { ascendingOrder } from '@battis/typescript-tricks';
import Accordion from 'react-bootstrap/Accordion';
import Card from 'react-bootstrap/Card';
import { HumanReadableText } from '../../../Format/HumanReadableText';
import type Schema from './Schema';
import Source from './Source/Component';

type Props = { view: Schema };

export default function View({ view }: Props) {
  const [first] = Object.keys(view.sources);
  return (
    <Card>
      <Card.Body>
        <Card.Title>
          <HumanReadableText
            text={view.id}
            humanReadable={`${view.viewer} viewing ${view.subject}`}
          />
        </Card.Title>
        <Accordion defaultActiveKey={first}>
          {Object.entries(view.sources).map(([name, source]) => (
            <Source viewId={view.id} key={name} source={source} />
          ))}
        </Accordion>
      </Card.Body>
    </Card>
  );
}
