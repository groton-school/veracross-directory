import { Subject } from '@/auth/Perspective/View/Subject.server';
import { JSONObject } from '@battis/typescript-tricks';

export type Binding<
  APIResponse extends JSONObject | JSONObject[],
  TransformedResponse extends JSONObject | JSONObject[] = APIResponse
> = {
  name: string;
  read: (id: number) => Promise<APIResponse | null | undefined>;
  transform?: (data: APIResponse | null) => TransformedResponse | null;
  label?: string;
};

export type BoundResponse<ReadAction extends (subject: Subject) => any> =
  ReadAction extends () => Promise<infer BoundResponseType>
    ? NonNullable<BoundResponseType>
    : never;
