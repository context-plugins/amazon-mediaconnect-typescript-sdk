import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerInputDestinationEndpointAssociatedResourceDetailsSchema,
  type RouterInputDestinationEndpointAssociatedResourceDetails,
} from "./router-input-destination-endpoint-associated-resource-details.js";

/** Exactly one member is set. */
export type DestinationEndpointAssociatedResourceDetails = {
  standard?: Record<string, unknown>;
  routerInput?: RouterInputDestinationEndpointAssociatedResourceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationEndpointAssociatedResourceDetailsSchema: Schema<DestinationEndpointAssociatedResourceDetails> =
  s.object<DestinationEndpointAssociatedResourceDetails>(
    {
      standard: s.optional(s.record(s.string(), s.unknown())),
      routerInput: s.optional(s.lazy(() => routerInputDestinationEndpointAssociatedResourceDetailsSchema)),
      _keysMap: {
        standard: "Standard",
        routerInput: "RouterInput",
      },
    },
    { additionalProperties: s.json() },
  );
