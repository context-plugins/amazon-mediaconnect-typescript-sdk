import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the router network interface. */
export const NetworkInterfaceTypePublic = {
  Public: "PUBLIC",
  Vpc: "VPC",
} as const;
export type NetworkInterfaceTypePublic =
  | (typeof NetworkInterfaceTypePublic)[keyof typeof NetworkInterfaceTypePublic]
  | (string & {});

export const networkInterfaceTypePublicSchema: EnumSchema<NetworkInterfaceTypePublic> =
  s.enumOf<NetworkInterfaceTypePublic>(NetworkInterfaceTypePublic);
