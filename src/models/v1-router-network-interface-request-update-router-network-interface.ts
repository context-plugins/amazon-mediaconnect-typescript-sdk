import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerNetworkInterfaceConfigurationSchema,
  type RouterNetworkInterfaceConfiguration,
} from "./router-network-interface-configuration.js";

export type V1RouterNetworkInterfaceRequestUpdateRouterNetworkInterface = {
  /** The updated name for the router network interface. */
  name?: string;
  /** Exactly one member is set. */
  configuration?: RouterNetworkInterfaceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterNetworkInterfaceRequestUpdateRouterNetworkInterfaceSchema: Schema<V1RouterNetworkInterfaceRequestUpdateRouterNetworkInterface> =
  s.object<V1RouterNetworkInterfaceRequestUpdateRouterNetworkInterface>(
    {
      name: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => routerNetworkInterfaceConfigurationSchema)),
      _keysMap: {
        name: "Name",
        configuration: "Configuration",
      },
    },
    { additionalProperties: s.json() },
  );
