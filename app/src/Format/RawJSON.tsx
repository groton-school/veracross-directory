import { JSONValue } from '@battis/typescript-tricks';

interface Props {
  json: unknown;
}

export function RawJSON({ json }: Props) {
  return <pre lang="json">{JSON.stringify(json, null, 2)}</pre>;
}
