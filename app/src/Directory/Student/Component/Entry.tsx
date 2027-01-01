'use client';

import Component from '@/Directory/Component/Entry';
import { Email } from '@/Format/Email';
import Schema from '../Schema.boilerplate';

type Props = { data: Schema };

export default function Entry({ data }: Props) {
  if (!data.student_id) return null;
  return (
    <tr>
      <td className="fit">
        <Component
          id={parseInt(`${data.student_id.value}`)}
          role={['Student']}
          name={
            data.full_name?.value ||
            data.entry_sort_name?.value ||
            data.student_id.value
          }
        />
      </td>
      <td className="fit">
        <Email email={data.email?.value} />
      </td>
      <td>
        {data.grade_level?.value || data.grade_level_id?.value.description}
      </td>
    </tr>
  );
}
