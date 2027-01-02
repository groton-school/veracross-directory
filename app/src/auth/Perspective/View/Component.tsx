import { HumanReadableText } from '@/Format/HumanReadableText';
import { ascendingOrder } from '@battis/typescript-tricks';
import Accordion from 'react-bootstrap/Accordion';
import Card from 'react-bootstrap/Card';
import ViewProvider from './Context';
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
        <ViewProvider view={view}>
          <Accordion defaultActiveKey={first}>
            {ascendingOrder(Object.values(view.sources))
              .by('label')
              .map((source) => (
                <Source key={source.name} source={source} />
              ))}
          </Accordion>
        </ViewProvider>
      </Card.Body>
    </Card>
  );
}
