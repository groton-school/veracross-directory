import SubjectProvider from '@/auth/Perspective/View/Subject/Context';
import Scale from '@/Format/Scale';
import Pronouns from '@/Person/Health/Component/Pronouns';
import NamePronunciation from '@/Person/NamePronunciation/Component';
import Photo from '@/Person/Photo/Component';
import Role, { roles } from '@/Person/Role';
import { XProp } from '@/Person/Schema/XProp';
import Alerts from '@/Person/Student/Alerts/Component';
import Stack from 'react-bootstrap/esm/Stack';

type Props = { id: number; role: Role[]; email?: string; name: string };

export default function Entry({ id, role, name }: Props) {
  return (
    <SubjectProvider
      subject={{
        id,
        [XProp.Roles]: roles(...role)
      }}
    >
      <Stack direction="horizontal" gap={2} className="mb-3">
        <Scale size={3}>
          <Photo />
        </Scale>
        <div>
          <div>
            {name}
            <Scale size={1.5}>
              <NamePronunciation />
            </Scale>
          </div>
          <Pronouns />
        </div>
        <Alerts />
      </Stack>
    </SubjectProvider>
  );
}
