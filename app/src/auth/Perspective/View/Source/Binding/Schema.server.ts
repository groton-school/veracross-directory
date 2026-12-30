import { Subject } from '@/auth/Perspective/View/Schema/Subject.server';
import { PropsWithPerson } from '@/Person/Schema';
import { JSONObject } from '@battis/typescript-tricks';
import { ComponentType } from 'react';

/**
 * A binding between a Veracross API endpoint and the application model
 * @param APIResponse the parsed JSON response returned from the API endpoint
 * @param TransformedResponse the JSON-serializable result of {@link Binding.transform} (if defined)
 */
type Binding<
  APIResponse extends JSONObject | JSONObject[],
  TransformedResponse extends JSONObject | JSONObject[] = APIResponse
> = {
  /** Unique identifier for this endpoint source (usually the API scope) */
  name: string;

  /**
   * A bindable read function
   *
   * This should map an record {@link id} number to a Veracross API endpoint, returning {@link APIResponse}
   *
   * @param id A Veracross record ID
   * @returns The {@link APIResponse}
   */
  read?: (id: number) => Promise<APIResponse | null | undefined>;

  /** A human-readable label for this source */
  label?: string;

  /**
   * A bindable search function
   *
   * This should map a {@link query} string to a Veracross API endpoint, returning  {@link APIResponse}[]
   * @param query The search query
   * @returns Array of {@license APIResponse} (possibly empty)
   */
  search?: (query: string) => Promise<APIResponse[]>;

  /**
   * A post-API call transformation of the response data
   *
   * This is called individually on the result of {@link Binding.read}() and on
   * each element of the result of {@link Binding.search} _before_
   * {@link Source} property visibility is applied.
   *
   * @param data The parsed JSON {@link APIResponse}
   * @returns The JSON-serializable {@link TransformedResponse}
   */
  transform?: (data: APIResponse | null) => TransformedResponse | null;

  /**
   * The React component that renders this souce, which expects
   * {@link PropsWithPerson}
   */
  component?: ComponentType<PropsWithPerson>;
};

export type BoundResponse<Read extends (subject: Subject) => any> =
  Read extends () => Promise<infer BoundResponseType>
    ? NonNullable<BoundResponseType>
    : never;

export type BoundSearchResult<Search extends (query: string) => any> =
  Search extends (query: string) => Promise<(infer BoundResultType)[]>
    ? BoundResultType
    : never;

export { type Binding as default };
