import Faculty from '../Faculty/Schema.boilerplate';
import Staff from '../Staff/Schema.boilerplate';
import Student from '../Student/Schema.boilerplate';

type Entry = Student | Faculty | Staff;

export { type Entry as default };
