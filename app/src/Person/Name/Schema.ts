type Name = {
  name_prefix?: string | null;
  first_name: string | null;
  preferred_name?: string | null;
  middle_name?: string | null;
  last_name: string | null;
  name_suffix?: string | null;
  graduation_year?: number | null;
  nick_name: string;
  informal_name: string;
  formal_name: string;
};

export { type Name as default };
