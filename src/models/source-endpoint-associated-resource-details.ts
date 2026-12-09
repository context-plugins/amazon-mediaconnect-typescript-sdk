import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerOutputSourceEndpointAssociatedResourceDetailsSchema,
  type RouterOutputSourceEndpointAssociatedResourceDetails,
} from "./router-output-source-endpoint-associated-resource-details.js";

/** Exactly one member is set. */
export type SourceEndpointAssociatedResourceDetails = {
  standard?: Record<string, unknown>;
  routerOutput?: RouterOutputSourceEndpointAssociatedResourceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceEndpointAssociatedResourceDetailsSchema: Schema<SourceEndpointAssociatedResourceDetails> =
  s.object<SourceEndpointAssociatedResourceDetails>(
    {
      standard: s.optional(s.record(s.string(), s.unknown())),
      routerOutput: s.optional(s.lazy(() => routerOutputSourceEndpointAssociatedResourceDetailsSchema)),
      _keysMap: {
        standard: "Standard",
        routerOutput: "RouterOutput",
      },
    },
    { additionalProperties: s.json() },
  );
