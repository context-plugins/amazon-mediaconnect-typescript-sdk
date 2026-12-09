import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerInputDestinationEndpointConnectionDetailsSchema,
  type RouterInputDestinationEndpointConnectionDetails,
} from "./router-input-destination-endpoint-connection-details.js";
import {
  standardDestinationEndpointConnectionDetailsSchema,
  type StandardDestinationEndpointConnectionDetails,
} from "./standard-destination-endpoint-connection-details.js";

/** Exactly one member is set. */
export type DestinationEndpointConnectionDetails = {
  standard?: StandardDestinationEndpointConnectionDetails;
  routerInput?: RouterInputDestinationEndpointConnectionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationEndpointConnectionDetailsSchema: Schema<DestinationEndpointConnectionDetails> =
  s.object<DestinationEndpointConnectionDetails>(
    {
      standard: s.optional(s.lazy(() => standardDestinationEndpointConnectionDetailsSchema)),
      routerInput: s.optional(s.lazy(() => routerInputDestinationEndpointConnectionDetailsSchema)),
      _keysMap: {
        standard: "Standard",
        routerInput: "RouterInput",
      },
    },
    { additionalProperties: s.json() },
  );
