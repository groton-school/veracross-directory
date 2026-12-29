import { Subject } from '@/auth/Perspective/View/Subject.server';
import { ArrayElement, JSONObject, JSONValue } from '@battis/typescript-tricks';

export type Binding<
  APIResponse extends JSONObject | JSONObject[],
  TransformedResponse extends JSONObject | JSONObject[] = APIResponse
> = {
  name: string;
  read?: (id: number) => Promise<APIResponse | null | undefined>;
  search?: (query: string) => Promise<APIResponse[]>;
  transform?: (data: APIResponse | null) => TransformedResponse | null;
  label?: string;
};

export type BoundResponse<Read extends (subject: Subject) => any> =
  Read extends () => Promise<infer BoundResponseType>
    ? NonNullable<BoundResponseType>
    : never;

export type BoundSearchResult<Search extends (query: string) => any> =
  Search extends (query: string) => Promise<(infer BoundResultType)[]>
    ? BoundResultType
    : never;
