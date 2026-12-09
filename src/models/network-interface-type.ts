import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of network interface. */
export const NetworkInterfaceType = {
  Ena: "ena",
  Efa: "efa",
} as const;
export type NetworkInterfaceType =
  | (typeof NetworkInterfaceType)[keyof typeof NetworkInterfaceType]
  | (string & {});

export const networkInterfaceTypeSchema: EnumSchema<NetworkInterfaceType> =
  s.enumOf<NetworkInterfaceType>(NetworkInterfaceType);
