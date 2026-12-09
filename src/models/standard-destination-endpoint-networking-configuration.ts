import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicDestinationEndpointNetworkingConfigurationSchema,
  type PublicDestinationEndpointNetworkingConfiguration,
} from "./public-destination-endpoint-networking-configuration.js";
import {
  vpcDestinationEndpointNetworkingConfigurationSchema,
  type VpcDestinationEndpointNetworkingConfiguration,
} from "./vpc-destination-endpoint-networking-configuration.js";

/** Exactly one member is set. */
export type StandardDestinationEndpointNetworkingConfiguration = {
  public?: PublicDestinationEndpointNetworkingConfiguration;
  vpc?: VpcDestinationEndpointNetworkingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardDestinationEndpointNetworkingConfigurationSchema: Schema<StandardDestinationEndpointNetworkingConfiguration> =
  s.object<StandardDestinationEndpointNetworkingConfiguration>(
    {
      public: s.optional(s.lazy(() => publicDestinationEndpointNetworkingConfigurationSchema)),
      vpc: s.optional(s.lazy(() => vpcDestinationEndpointNetworkingConfigurationSchema)),
      _keysMap: {
        public: "Public",
        vpc: "Vpc",
      },
    },
    { additionalProperties: s.json() },
  );
