'use client';

import { useBinding } from '@/auth/Perspective/View/Source/Binding/Context';
import { RawJSON } from '@/Format/RawJSON';
import Scale from '@/Format/Scale';
import Card from 'react-bootstrap/Card';
import Schema from '../Schema';
import { Data } from './Data';

export default function Example({
  name,
  example
}: {
  name: string;
  id?: number;
  example?: Schema;
}) {
  const { map } = useBinding();
  const { [name]: { component } = {} } = map;
  const Component = component || (() => <RawJSON json={null} />);

  return (
    <Card>
      <Card.Header>
        <Scale size={3}>
          <div className="d-flex justify-content-center">
            <Component />
          </div>
        </Scale>
      </Card.Header>
      <Card.Body>
        <Data example={example} />
      </Card.Body>
    </Card>
  );
}
