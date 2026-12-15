export function currentYear() {
  const now = new Date();
  let school_year = now.getFullYear();
  if (now.getMonth() < 6) {
    school_year--;
  }
  return { school_year };
}
