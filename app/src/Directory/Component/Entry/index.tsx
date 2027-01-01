import SubjectProvider from '@/auth/Perspective/View/Subject/Context';
import { Name } from '@/Format/Name';
import Scale from '@/Format/Scale';
import NameProvider from '@/Person/Name/Context';
import Photo from '@/Person/Photo/Component';
import PhotoData from '@/Person/Photo/Schema.boilerplate';
import Role, { roles } from '@/Person/Role';
import { XProp } from '@/Person/Schema/XProp';
import Alerts from '@/Person/Student/Alerts/Component';
import { ReactNode } from 'react';
import Stack from 'react-bootstrap/esm/Stack';
import Schema from '../../Schema/Entry';

import './styles.scss';

type Props = {
  id: number;
  role: Role[];
  email?: string;
  entry: Schema;
  contactInfo?: ReactNode;
  personalInfo?: ReactNode;
  data?: Schema;
};

export default function Entry({
  id,
  role,
  entry,
  contactInfo = null,
  personalInfo = null,
  data
}: Props) {
  if (data) entry = data;

  return (
    <SubjectProvider
      subject={{
        id,
        [XProp.Roles]: roles(...role)
      }}
    >
      <>
        <td className="fit">
          <NameProvider entry={entry}>
            <Stack direction="horizontal" gap={2} className="mb-3">
              <Scale size={3}>
                <Photo
                  data={
                    'photo_url' in entry && entry.photo_url?.value
                      ? ({ download_url: entry.photo_url } as PhotoData)
                      : undefined
                  }
                />
              </Scale>
              <Name />
              <Alerts />
            </Stack>
          </NameProvider>
        </td>
        <td className="fit">{contactInfo}</td>
        <td>{personalInfo}</td>
      </>
    </SubjectProvider>
  );
}
