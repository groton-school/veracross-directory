'use client';

import SubjectProvider from '@/auth/Perspective/View/Subject/Context';
import Component from '@/Directory/Component/Entry';
import { Email } from '@/Format/Email';
import Scale from '@/Format/Scale';
import Pronouns from '@/Person/Health/Component/Pronouns';
import NamePronunciation from '@/Person/NamePronunciation/Component';
import Photo from '@/Person/Photo/Component';
import { roles } from '@/Person/Role';
import { XProp } from '@/Person/Schema/XProp';
import Stack from 'react-bootstrap/Stack';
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
      <td>{data.entry_sort_name?.value}</td>
    </tr>
  );
}
