import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicRouterNetworkInterfaceConfigurationSchema,
  type PublicRouterNetworkInterfaceConfiguration,
} from "./public-router-network-interface-configuration.js";
import {
  vpcRouterNetworkInterfaceConfigurationSchema,
  type VpcRouterNetworkInterfaceConfiguration,
} from "./vpc-router-network-interface-configuration.js";

/** Exactly one member is set. */
export type RouterNetworkInterfaceConfiguration = {
  public?: PublicRouterNetworkInterfaceConfiguration;
  vpc?: VpcRouterNetworkInterfaceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerNetworkInterfaceConfigurationSchema: Schema<RouterNetworkInterfaceConfiguration> =
  s.object<RouterNetworkInterfaceConfiguration>(
    {
      public: s.optional(s.lazy(() => publicRouterNetworkInterfaceConfigurationSchema)),
      vpc: s.optional(s.lazy(() => vpcRouterNetworkInterfaceConfigurationSchema)),
      _keysMap: {
        public: "Public",
        vpc: "Vpc",
      },
    },
    { additionalProperties: s.json() },
  );
