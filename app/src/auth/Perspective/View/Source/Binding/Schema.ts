import type { ArrayElement, JSONObject } from '@battis/typescript-tricks';
import type { ComponentType } from 'react';
import type Source from '../Schema';
import type { WithSourceApplied } from '../Schema/WithSourceApplied.server';

export type APIResponse = JSONObject | JSONObject[];

/**
 * A binding between a Veracross API endpoint and the application model
 * @param APIResponse the parsed JSON response returned from the API endpoint
 * @param TransformedResponse the JSON-serializable result of {@link Binding.transform} (if defined)
 */
type Binding<
  A extends APIResponse,
  TransformedResponse extends JSONObject = A extends JSONObject[]
    ? ArrayElement<A>
    : A
> = {
  /** Unique identifier for this endpoint source (usually the API scope) */
  name: string;

  /**
   * A bindable read function
   *
   * This should map a record {@link id} number to a Veracross API endpoint, returning {@link A}
   *
   * @param id A Veracross record ID
   * @returns The {@link A}
   */
  read?: (id: number) => Promise<A | null | undefined>;

  /** A human-readable label for this source */
  label?: string;

  /**
   * A bindable search function
   *
   * This should map a {@link query} string to a Veracross API endpoint, returning  {@link A}[]
   * @param query The search query
   * @returns Array of {@license APIResponse} (possibly empty)
   */
  search?: (query: string) => Promise<A extends JSONObject ? A[] : A>;

  /**
   * A post-API call transformation of the response data
   *
   * This is called individually on the result of {@link Binding.read}() and on
   * each element of the result of {@link Binding.search} _before_
   * {@link Source} property visibility is applied.
   *
   * @param data The parsed JSON {@link A}
   * @returns The JSON-serializable {@link TransformedResponse}
   */
  transform?: (data: A | null) => TransformedResponse | null;

  /**
   * The React component that renders this souce
   */
  component?: ComponentType<any>;
};

export type BoundData<B extends Binding<any, any>> = WithSourceApplied<
  Source,
  B['transform'] extends (...args: any[]) => infer T
    ? NonNullable<T>
    : B['read'] extends (...args: any[]) => infer R
      ? NonNullable<Awaited<R>>
      : B['search'] extends (...args: any[]) => infer R
        ? ArrayElement<Awaited<R>>
        : never
>;

export { type Binding as default };
