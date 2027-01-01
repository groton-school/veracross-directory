'use client';

import Component from '@/Directory/Component/Entry';
import { Email } from '@/Format/Email';
import { Label } from '@/Format/Label';
import { Phone } from '@/Format/Phone';
import Schema from '../Schema.boilerplate';

type Props = { data: Schema };

export default function Student({ data }: Props) {
  if (!data.student_id) return null;
  return (
    <Component
      id={parseInt(`${data.student_id.value}`)}
      role={['Student']}
      entry={data}
      contactInfo={[
        data.email?.value && (
          <Label label={data.email.label}>
            <Email email={data.email.value} />
          </Label>
        ),
        data.phone_mobile?.value && (
          <Label label={data.phone_mobile.label}>
            <Phone phone={data.phone_mobile.value} />
          </Label>
        ),
        data.household_1_phone?.value && (
          <Label label={data.household_1_phone.label}>
            <Phone phone={data.household_1_phone.value} />
          </Label>
        ),
        data.household_2_phone?.value && (
          <Label label={data.household_2_phone.label}>
            <Phone phone={data.household_2_phone.value} />
          </Label>
        )
      ]}
      personalInfo={
        data.grade_level?.value || data.grade_level_id?.value.description
      }
    />
  );
}
