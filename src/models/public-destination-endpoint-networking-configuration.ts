import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicDestinationEndpointNetworkingConfigurationAllowRuleSchema,
  type PublicDestinationEndpointNetworkingConfigurationAllowRule,
} from "./public-destination-endpoint-networking-configuration-allow-rule.js";

export type PublicDestinationEndpointNetworkingConfiguration = {
  /**
   * The rules that specify which CIDR blocks can connect to the destination endpoint. You can
   * specify up to 10 rules.
   */
  destinationAllowRules: PublicDestinationEndpointNetworkingConfigurationAllowRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicDestinationEndpointNetworkingConfigurationSchema: Schema<PublicDestinationEndpointNetworkingConfiguration> =
  s.object<PublicDestinationEndpointNetworkingConfiguration>(
    {
      destinationAllowRules: s.array(
        s.lazy(() => publicDestinationEndpointNetworkingConfigurationAllowRuleSchema),
      ),
      _keysMap: {
        destinationAllowRules: "DestinationAllowRules",
      },
    },
    { additionalProperties: s.json() },
  );
