import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublicRouterNetworkInterfaceRule = {
  /** The CIDR block that is allowed to access the public router network interface. */
  cidr: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicRouterNetworkInterfaceRuleSchema: Schema<PublicRouterNetworkInterfaceRule> =
  s.object<PublicRouterNetworkInterfaceRule>(
    {
      cidr: s.string(),
      _keysMap: {
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
