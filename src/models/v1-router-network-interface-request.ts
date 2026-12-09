import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerNetworkInterfaceConfigurationSchema,
  type RouterNetworkInterfaceConfiguration,
} from "./router-network-interface-configuration.js";

export type V1RouterNetworkInterfaceRequest = {
  /** The name of the router network interface. */
  name: string;
  /** Exactly one member is set. */
  configuration: RouterNetworkInterfaceConfiguration;
  /**
   * The Amazon Web Services Region for the router network interface. Defaults to the current region
   * if not specified.
   */
  regionName?: string;
  /** Key-value pairs that can be used to tag and organize this router network interface. */
  tags?: Record<string, string>;
  /** A unique identifier for the request to ensure idempotency. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterNetworkInterfaceRequestSchema: Schema<V1RouterNetworkInterfaceRequest> =
  s.object<V1RouterNetworkInterfaceRequest>(
    {
      name: s.string(),
      configuration: routerNetworkInterfaceConfigurationSchema,
      regionName: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        configuration: "Configuration",
        regionName: "RegionName",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
