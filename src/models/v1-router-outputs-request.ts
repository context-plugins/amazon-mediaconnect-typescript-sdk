import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerOutputFilterSchema, type RouterOutputFilter } from "./router-output-filter.js";

export type V1RouterOutputsRequest = {
  /** The filters to apply when retrieving the list of router outputs. */
  filters?: RouterOutputFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterOutputsRequestSchema: Schema<V1RouterOutputsRequest> = s.object<V1RouterOutputsRequest>(
  {
    filters: s.optional(s.array(s.lazy(() => routerOutputFilterSchema))),
    _keysMap: {
      filters: "Filters",
    },
  },
  { additionalProperties: s.json() },
);
