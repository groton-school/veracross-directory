import StaffFaculty from '../Faculty/Schema.boilerplate';
import Student from '../Student/Schema.boilerplate';

type Entry = Student | StaffFaculty;

export { type Entry as default };
