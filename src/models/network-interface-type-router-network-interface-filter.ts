import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NetworkInterfaceTypeRouterNetworkInterfaceFilter = {
  Public: "PUBLIC",
  Vpc: "VPC",
} as const;
export type NetworkInterfaceTypeRouterNetworkInterfaceFilter =
  | (typeof NetworkInterfaceTypeRouterNetworkInterfaceFilter)[keyof typeof NetworkInterfaceTypeRouterNetworkInterfaceFilter]
  | (string & {});

export const networkInterfaceTypeRouterNetworkInterfaceFilterSchema: EnumSchema<NetworkInterfaceTypeRouterNetworkInterfaceFilter> =
  s.enumOf<NetworkInterfaceTypeRouterNetworkInterfaceFilter>(
    NetworkInterfaceTypeRouterNetworkInterfaceFilter,
  );
