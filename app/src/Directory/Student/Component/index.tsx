'use client';

import Directory from '@/Directory/Component';
import { search } from '../Actions/search.boilerplate';
import Component from './Entry';

type Props = { query?: string };

export default function StudentDirectory({ query }: Props) {
  return (
    <Directory
      name="Student"
      query={query}
      search={search}
      identify={(e) =>
        e.student_id?.value ? parseInt(e.student_id?.value) : null
      }
      Component={Component}
    />
  );
}
