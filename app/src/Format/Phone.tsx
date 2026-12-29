interface Props {
  phone?: string | null;
}

export function Phone({ phone }: Props) {
  if (phone) {
    return (
      <div>
        <a href={`tel:${phone}`}>{phone}</a>
      </div>
    );
  }
  return null;
}
