import { isRole } from '@/Role';
import { notFound } from 'next/navigation';
import Perspective from './Component';
import { list } from './View/Actions/list';
import { mapping } from './View/mapping';

export default async function Loader({ role }: { role: string }) {
  if (isRole(role)) {
    const views = await list(role);
    const example = Object.fromEntries(
      await Promise.all(
        views.map(async (view) => [
          view.subjects.join(''),
          Object.fromEntries(
            await Promise.all(
              Object.entries(view.sources).map(
                async ([name, { exampleId }]) => [
                  name,
                  exampleId ? await mapping[name](exampleId) : {}
                ]
              )
            )
          )
        ])
      )
    );
    return (
      <Perspective
        viewer={role}
        views={views.map((v) => v.toSchema())}
        example={example}
      />
    );
  }
  notFound();
}
