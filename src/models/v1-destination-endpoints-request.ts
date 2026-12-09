import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationEndpointFilterSchema,
  type DestinationEndpointFilter,
} from "./destination-endpoint-filter.js";

export type V1DestinationEndpointsRequest = {
  /** The filters to apply to the list of destination endpoints. */
  filters?: DestinationEndpointFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DestinationEndpointsRequestSchema: Schema<V1DestinationEndpointsRequest> =
  s.object<V1DestinationEndpointsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => destinationEndpointFilterSchema))),
      _keysMap: {
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
