import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerInputDestinationEndpointConfigurationSchema,
  type RouterInputDestinationEndpointConfiguration,
} from "./router-input-destination-endpoint-configuration.js";
import {
  standardDestinationEndpointConfigurationSchema,
  type StandardDestinationEndpointConfiguration,
} from "./standard-destination-endpoint-configuration.js";

/** Exactly one member is set. */
export type DestinationEndpointConfiguration = {
  standard?: StandardDestinationEndpointConfiguration;
  routerInput?: RouterInputDestinationEndpointConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationEndpointConfigurationSchema: Schema<DestinationEndpointConfiguration> =
  s.object<DestinationEndpointConfiguration>(
    {
      standard: s.optional(s.lazy(() => standardDestinationEndpointConfigurationSchema)),
      routerInput: s.optional(s.lazy(() => routerInputDestinationEndpointConfigurationSchema)),
      _keysMap: {
        standard: "Standard",
        routerInput: "RouterInput",
      },
    },
    { additionalProperties: s.json() },
  );
