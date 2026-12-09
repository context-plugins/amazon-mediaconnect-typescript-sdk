import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicSourceEndpointNetworkingConfigurationAllowRuleSchema,
  type PublicSourceEndpointNetworkingConfigurationAllowRule,
} from "./public-source-endpoint-networking-configuration-allow-rule.js";

export type PublicSourceEndpointNetworkingConfiguration = {
  /**
   * The rules that specify which CIDR blocks can connect to the source endpoint. You can specify up
   * to 10 rules.
   */
  sourceAllowRules: PublicSourceEndpointNetworkingConfigurationAllowRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicSourceEndpointNetworkingConfigurationSchema: Schema<PublicSourceEndpointNetworkingConfiguration> =
  s.object<PublicSourceEndpointNetworkingConfiguration>(
    {
      sourceAllowRules: s.array(s.lazy(() => publicSourceEndpointNetworkingConfigurationAllowRuleSchema)),
      _keysMap: {
        sourceAllowRules: "SourceAllowRules",
      },
    },
    { additionalProperties: s.json() },
  );
