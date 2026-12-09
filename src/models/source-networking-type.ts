import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The networking type of the source endpoint. Valid values include the following: PUBLIC – The
 * source endpoint is publicly accessible. VPC – The source endpoint is in a virtual private cloud
 * (VPC).
 */
export const SourceNetworkingType = {
  Public: "PUBLIC",
  Vpc: "VPC",
} as const;
export type SourceNetworkingType =
  | (typeof SourceNetworkingType)[keyof typeof SourceNetworkingType]
  | (string & {});

export const sourceNetworkingTypeSchema: EnumSchema<SourceNetworkingType> =
  s.enumOf<SourceNetworkingType>(SourceNetworkingType);
