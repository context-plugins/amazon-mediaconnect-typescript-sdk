import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicSourceEndpointNetworkingConfigurationSchema,
  type PublicSourceEndpointNetworkingConfiguration,
} from "./public-source-endpoint-networking-configuration.js";
import {
  vpcSourceEndpointNetworkingConfigurationSchema,
  type VpcSourceEndpointNetworkingConfiguration,
} from "./vpc-source-endpoint-networking-configuration.js";

/** Exactly one member is set. */
export type StandardSourceEndpointNetworkingConfiguration = {
  public?: PublicSourceEndpointNetworkingConfiguration;
  vpc?: VpcSourceEndpointNetworkingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardSourceEndpointNetworkingConfigurationSchema: Schema<StandardSourceEndpointNetworkingConfiguration> =
  s.object<StandardSourceEndpointNetworkingConfiguration>(
    {
      public: s.optional(s.lazy(() => publicSourceEndpointNetworkingConfigurationSchema)),
      vpc: s.optional(s.lazy(() => vpcSourceEndpointNetworkingConfigurationSchema)),
      _keysMap: {
        public: "Public",
        vpc: "Vpc",
      },
    },
    { additionalProperties: s.json() },
  );
