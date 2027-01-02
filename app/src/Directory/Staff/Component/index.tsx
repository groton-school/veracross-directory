'use client';

import Directory from '@/Directory/Component';
import { search } from '../Actions/search.boilerplate';
import Component from './Entry';

type Props = { query?: string };

export default function StaffDirectory({ query }: Props) {
  return (
    <Directory
      name="Staff"
      query={query}
      search={search}
      identify={(e) => e.person_id?.value}
      Component={Component}
    />
  );
}
