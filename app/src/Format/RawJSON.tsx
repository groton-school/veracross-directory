interface Props {
  value: unknown;
}

export function RawJSON({ value }: Props) {
  return <pre lang="json">{JSON.stringify(value, null, 2)}</pre>;
}
