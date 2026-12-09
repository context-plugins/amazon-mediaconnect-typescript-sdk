import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublicDestinationEndpointNetworkingConfigurationAllowRule = {
  /** The CIDR block that is allowed to connect to the destination endpoint, in CIDR notation. */
  cidr: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicDestinationEndpointNetworkingConfigurationAllowRuleSchema: Schema<PublicDestinationEndpointNetworkingConfigurationAllowRule> =
  s.object<PublicDestinationEndpointNetworkingConfigurationAllowRule>(
    {
      cidr: s.string(),
      _keysMap: {
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
