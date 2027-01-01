'use client';

import { RawJSON } from '@/Format/RawJSON';
import { JSONValue } from '@battis/typescript-tricks';
import Card from 'react-bootstrap/Card';
import Table from 'react-bootstrap/Table';

type Props = { example?: JSONValue | object };

export function Data({ example }: Props) {
  if (!example) return null;
  if (typeof example !== 'object') return <RawJSON value={example} />;
  if (Array.isArray(example))
    return (
      <>
        {example.map((e) => (
          <Card>
            <Card.Body>
              <Data example={e} />
            </Card.Body>
          </Card>
        ))}
      </>
    );
  return (
    <Table responsive striped hover>
      <tbody>
        {Object.entries(example).map(([name, prop]) => {
          const { label, value = prop } = prop || {};
          return (
            <tr>
              <th>{label || name}</th>
              <td>
                <RawJSON
                  value={value && value.description ? value.description : value}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}
