import { LastMonthInAcademicYear } from '@/lib/Settings';

export function currentYear() {
  const now = new Date();
  let school_year = now.getFullYear();
  if (now.getMonth() < LastMonthInAcademicYear) {
    school_year--;
  }
  return { school_year };
}
