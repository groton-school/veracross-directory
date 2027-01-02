import SubjectProvider from '@/auth/Perspective/View/Subject/Context';
import Scale from '@/Format/Scale';
import { Name } from '@/Name/Component';
import NameProvider from '@/Name/Context';
import Photo from '@/Person/Photo/Component';
import PhotoData from '@/Person/Photo/Schema.boilerplate';
import Role, { roles } from '@/Person/Role';
import { XProp } from '@/Person/Schema/XProp';
import Alerts from '@/Person/Student/Alerts/Component';
import { ReactNode } from 'react';
import Button from 'react-bootstrap/Button';
import Stack from 'react-bootstrap/Stack';
import Schema from '../../Schema/Entry';

import './styles.scss';

type Props = {
  id?: number;
  role?: Role[];
  email?: string;
  entry: Schema;
  contactInfo?: ReactNode;
  personalInfo?: ReactNode;
  showProfile?: () => void;
  data?: Schema;
};

export default function Entry({
  id,
  role,
  entry,
  contactInfo = null,
  personalInfo = null,
  showProfile,
  data
}: Props) {
  if (data) entry = data;

  if (!id || !role || !entry) return null;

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
                <Button onClick={showProfile} className="p-0" variant="link">
                  <Photo
                    data={
                      'photo_url' in entry && entry.photo_url?.value
                        ? ({ download_url: entry.photo_url } as PhotoData)
                        : undefined
                    }
                  />
                </Button>
              </Scale>
              <Name action={showProfile} />
              <Alerts />
            </Stack>
          </NameProvider>
        </td>
        <td className="fit">{contactInfo}</td>
        <td onClick={showProfile}>{personalInfo}</td>
      </>
    </SubjectProvider>
  );
}
