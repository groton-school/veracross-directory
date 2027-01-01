import Role from '@/Person/Role';
import { io } from 'next/cache';
import React from 'react';
import { list } from '../View/Actions/list';
import BindingProvider from '../View/Source/Binding/Context';
import { map } from '../View/Source/map.server';
import Component from './Perspective';

type Props = { viewer: Role };

export default async function Perspective({ viewer }: Props) {
  await io();
  const views = await list(viewer);
  const renderers = Object.fromEntries(
    Object.entries(map).map(([name, { label, component } = {}]) => [
      name,
      {
        name,
        label,
        component: component ? React.createElement(component) : null
      }
    ])
  );
  return (
    <BindingProvider map={renderers}>
      <Component viewer={viewer} views={views} />
    </BindingProvider>
  );
}
