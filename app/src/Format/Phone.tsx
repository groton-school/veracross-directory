interface Props {
  phone?: string | null;
}

export function Phone({ phone }: Props) {
  if (!phone) return null;

  return (
    <div>
      <a href={`tel:${phone}`}>{phone}</a>
    </div>
  );
}
