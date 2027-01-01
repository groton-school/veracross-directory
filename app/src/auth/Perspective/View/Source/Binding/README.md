# Binding a Veracross API endpoint

Creating a new binding to an API Endpoint entails several steps:

1. Define the `binding.server.ts` within the appropriate model hierarchy
2. Create the supporting boilerplate files (see [_template.boilerplate](../../../../../_template.boilerplate/))
3. Add the link to the [map.server.ts](../map.server.ts) file
4. Update the Firestore permissions documents to include this new source in the appropriate views.

## `path/to/ModelName/binding.server.ts`

Define the binding between the endpoint and the app, with a possible transformation of the endpoint result _before_ `Source` visibility is applied (`transform()` has access to the _original_ API response).

```ts
import { Veracross } from '@delegated-token/veracross';
import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import Component from './Comoponent';

const binding = {
    label: 'Human-readable name' // optional, shows in configuration
    name: Veracross.Data.<Endpoint>.<SCOPE> // e.g. READ_SCOPE or LIST_SCOPE

    // at least one of read or search should be defined
    read: (id) => Veracross.Data.<Endpoint>.<action>({ <parameters> }),
    search: (query) => Veracross.Data.<endpoint>.<action>({ <parameters> })

    // optional
    transform: (data) => transformedData
    component: Component
}: satisfies Binding<DeclaredAPIResponseType, DeclaredTransformResultType>

export {binding as default}
```

## Actions

Both `read` and `search` are optional boilerplate -- and require matching entries in the `binding.server.ts` file if used.

### `path/to/ModelName/Actions/read.boilerplate.ts`

Expose a `read` action for this endpoint within the app.

```ts
'use server';

import type { Subject } from '@/auth/Perspective/View/Schema/Subject.server';
import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/read.server';
import type Source from '@/auth/Perspective/View/Source/Schema';
import binding from '../binding.server';

export default async function read(subject: Subject, source?: Source | null) {
  return Binding.read(binding, subject, source);
}
```

### `path/to/ModelName/Actions/search.boilerplate.ts`

Expose a `search` action for this endpoint within the app.

```ts
'use server';

import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/search.server';
import type Source from '@/auth/Perspective/View/Source/Schema';
import binding from '../binding.server';

export default async function search(query: string, source?: Source | null) {
  return Binding.search(binding, query, source);
}
```

## `path/to/ModelName/Schema.boilerplate.ts`

This boilerplate is an optional convenience, and not always necessary.

Expose the `ModelName` type for this endpoint within the app, as it appears after transformation and `Source` visibility application.

```ts
import type { BoundData } from '@/auth/PerspectiveView/Source/Binding/Schema';
import type binding from './binding,server';

type ModelName = BoundData<typeof binding>;

export { type ModelName as default };
```
