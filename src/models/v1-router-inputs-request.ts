import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerInputFilterSchema, type RouterInputFilter } from "./router-input-filter.js";

export type V1RouterInputsRequest = {
  /** The filters to apply when retrieving the list of router inputs. */
  filters?: RouterInputFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterInputsRequestSchema: Schema<V1RouterInputsRequest> = s.object<V1RouterInputsRequest>(
  {
    filters: s.optional(s.array(s.lazy(() => routerInputFilterSchema))),
    _keysMap: {
      filters: "Filters",
    },
  },
  { additionalProperties: s.json() },
);
