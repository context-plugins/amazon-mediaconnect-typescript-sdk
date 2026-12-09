import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerOutputSourceEndpointConnectionDetailsSchema,
  type RouterOutputSourceEndpointConnectionDetails,
} from "./router-output-source-endpoint-connection-details.js";
import {
  standardSourceEndpointConnectionDetailsSchema,
  type StandardSourceEndpointConnectionDetails,
} from "./standard-source-endpoint-connection-details.js";

/** Exactly one member is set. */
export type SourceEndpointConnectionDetails = {
  standard?: StandardSourceEndpointConnectionDetails;
  routerOutput?: RouterOutputSourceEndpointConnectionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceEndpointConnectionDetailsSchema: Schema<SourceEndpointConnectionDetails> =
  s.object<SourceEndpointConnectionDetails>(
    {
      standard: s.optional(s.lazy(() => standardSourceEndpointConnectionDetailsSchema)),
      routerOutput: s.optional(s.lazy(() => routerOutputSourceEndpointConnectionDetailsSchema)),
      _keysMap: {
        standard: "Standard",
        routerOutput: "RouterOutput",
      },
    },
    { additionalProperties: s.json() },
  );
