import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicRouterNetworkInterfaceRuleSchema,
  type PublicRouterNetworkInterfaceRule,
} from "./public-router-network-interface-rule.js";

export type PublicRouterNetworkInterfaceConfiguration = {
  /** The list of allowed CIDR blocks for the public router network interface. */
  allowRules: PublicRouterNetworkInterfaceRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicRouterNetworkInterfaceConfigurationSchema: Schema<PublicRouterNetworkInterfaceConfiguration> =
  s.object<PublicRouterNetworkInterfaceConfiguration>(
    {
      allowRules: s.array(s.lazy(() => publicRouterNetworkInterfaceRuleSchema)),
      _keysMap: {
        allowRules: "AllowRules",
      },
    },
    { additionalProperties: s.json() },
  );
