import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInterfaceTypeRouterNetworkInterfaceFilterSchema,
  type NetworkInterfaceTypeRouterNetworkInterfaceFilter,
} from "./network-interface-type-router-network-interface-filter.js";

/** Exactly one member is set. */
export type RouterNetworkInterfaceFilter = {
  /** The AWS Regions of the router network interfaces to include in the filter. */
  regionNames?: string[];
  /** The types of router network interfaces to include in the filter. */
  networkInterfaceTypes?: NetworkInterfaceTypeRouterNetworkInterfaceFilter[];
  /** The names of the router network interfaces to include in the filter. */
  nameContains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerNetworkInterfaceFilterSchema: Schema<RouterNetworkInterfaceFilter> =
  s.object<RouterNetworkInterfaceFilter>(
    {
      regionNames: s.optional(s.array(s.string())),
      networkInterfaceTypes: s.optional(
        s.array(s.lazy(() => networkInterfaceTypeRouterNetworkInterfaceFilterSchema)),
      ),
      nameContains: s.optional(s.array(s.string())),
      _keysMap: {
        regionNames: "RegionNames",
        networkInterfaceTypes: "NetworkInterfaceTypes",
        nameContains: "NameContains",
      },
    },
    { additionalProperties: s.json() },
  );
