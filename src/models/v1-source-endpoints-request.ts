import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceEndpointFilterSchema, type SourceEndpointFilter } from "./source-endpoint-filter.js";

export type V1SourceEndpointsRequest = {
  /** The filters to apply to the list of source endpoints. */
  filters?: SourceEndpointFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SourceEndpointsRequestSchema: Schema<V1SourceEndpointsRequest> =
  s.object<V1SourceEndpointsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => sourceEndpointFilterSchema))),
      _keysMap: {
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
