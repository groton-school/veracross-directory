'use client';

import Component from '@/Directory/Component/Entry';
import { Email } from '@/Format/Email';
import { Label } from '@/Format/Label';
import { Phone } from '@/Format/Phone';
import Schema from '../Schema.boilerplate';

type Props = { data: Schema };

export default function Student({ data }: Props) {
  if (!data.person_id) return null;
  return (
    <Component
      id={parseInt(`${data.person_id.value}`)}
      role={['Faculty']}
      entry={data}
      contactInfo={[
        data.email?.value && (
          <Label label={data.email.label}>
            <Email email={data.email.value} />
          </Label>
        ),
        data.phone_business?.value && (
          <Label label={data.phone_business.label}>
            <Phone phone={data.phone_business.value} />
          </Label>
        ),
        data.room?.value && (
          <Label label={data.room.label}>{data.room.value}</Label>
        )
      ]}
      personalInfo={[
        data.job_title?.value && <div>{data.job_title.value}</div>,
        data.department?.value && (
          <div>{data.department.value.split(',').join(', ')}</div>
        ),
        data.biography?.value && <div>{data.biography.value}</div>
      ]}
    />
  );
}
