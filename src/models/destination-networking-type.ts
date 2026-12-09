import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The networking type of the destination endpoint. Valid values include the following: PUBLIC – The
 * destination endpoint is publicly accessible. VPC – The destination endpoint is in a virtual
 * private cloud (VPC).
 */
export const DestinationNetworkingType = {
  Public: "PUBLIC",
  Vpc: "VPC",
} as const;
export type DestinationNetworkingType =
  | (typeof DestinationNetworkingType)[keyof typeof DestinationNetworkingType]
  | (string & {});

export const destinationNetworkingTypeSchema: EnumSchema<DestinationNetworkingType> =
  s.enumOf<DestinationNetworkingType>(DestinationNetworkingType);
