import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationTypeDestinationEndpointFilterSchema,
  type DestinationTypeDestinationEndpointFilter,
} from "./destination-type-destination-endpoint-filter.js";

/** Exactly one member is set. */
export type DestinationEndpointFilter = {
  /** Filters the results to destination endpoints in the specified Amazon Web Services Regions. */
  regionNames?: string[];
  /** Filters the results to destination endpoints of the specified types. */
  destinationTypes?: DestinationTypeDestinationEndpointFilter[];
  /** Filters the results to destination endpoints whose names contain the specified strings. */
  nameContains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationEndpointFilterSchema: Schema<DestinationEndpointFilter> =
  s.object<DestinationEndpointFilter>(
    {
      regionNames: s.optional(s.array(s.string())),
      destinationTypes: s.optional(s.array(s.lazy(() => destinationTypeDestinationEndpointFilterSchema))),
      nameContains: s.optional(s.array(s.string())),
      _keysMap: {
        regionNames: "RegionNames",
        destinationTypes: "DestinationTypes",
        nameContains: "NameContains",
      },
    },
    { additionalProperties: s.json() },
  );
