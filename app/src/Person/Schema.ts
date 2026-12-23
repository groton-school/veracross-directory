import { Veracross } from '@delegated-token/veracross';
import Parent from './Parent/Schema';
import StaffFaculty from './StaffFaculty/Schema';
import Student from './Student/Schema';

export interface NameFormats {
  nick_name: string;
  formal_name: string;
  informal_name: string;
}

type Person = {
  roles: Veracross.Data.PersonRoles.ListPersonRoleExpandedCollection;
} & (
  | ({ roles: [{ role_id: { description: 'Student' } }] } & Student)
  | ({ roles: [{ role_id: { description: 'Parent' } }] } & Parent)
  | ({
      roles: [{ role_id: { description: 'Staff' | 'Faculty' } }];
    } & StaffFaculty)
);

export default Person;
