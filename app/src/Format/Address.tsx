import Stack from 'react-bootstrap/Stack';

export interface Props {
  lines?: (string | null | undefined)[];
  city?: string | null;
  state_or_province?: string | null;
  zip?: string | null;
  country?: string | null;
}

export function Address({
  lines = [],
  city,
  state_or_province,
  zip,
  country
}: Props) {
  return (
    <Stack direction="vertical">
      {[
        ...lines,
        [[city, state_or_province].filter((e) => !!e).join(', '), zip]
          .filter((e) => !!e)
          .join(' ')
          .trim(),
        country
      ]
        .filter((e) => !!e)
        .map((e) => (
          <div>{e}</div>
        ))}
    </Stack>
  );
}
