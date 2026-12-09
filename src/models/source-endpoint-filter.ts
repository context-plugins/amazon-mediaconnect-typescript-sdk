import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceTypeSourceEndpointFilterSchema,
  type SourceTypeSourceEndpointFilter,
} from "./source-type-source-endpoint-filter.js";

/** Exactly one member is set. */
export type SourceEndpointFilter = {
  /** Filters the results to source endpoints in the specified Amazon Web Services Regions. */
  regionNames?: string[];
  /** Filters the results to source endpoints of the specified types. */
  sourceTypes?: SourceTypeSourceEndpointFilter[];
  /** Filters the results to source endpoints whose names contain the specified strings. */
  nameContains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceEndpointFilterSchema: Schema<SourceEndpointFilter> = s.object<SourceEndpointFilter>(
  {
    regionNames: s.optional(s.array(s.string())),
    sourceTypes: s.optional(s.array(s.lazy(() => sourceTypeSourceEndpointFilterSchema))),
    nameContains: s.optional(s.array(s.string())),
    _keysMap: {
      regionNames: "RegionNames",
      sourceTypes: "SourceTypes",
      nameContains: "NameContains",
    },
  },
  { additionalProperties: s.json() },
);
