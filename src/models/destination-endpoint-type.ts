import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the connected destination endpoint. */
export const DestinationEndpointType = {
  Standard: "STANDARD",
  RouterInput: "ROUTER_INPUT",
} as const;
export type DestinationEndpointType =
  | (typeof DestinationEndpointType)[keyof typeof DestinationEndpointType]
  | (string & {});

export const destinationEndpointTypeSchema: EnumSchema<DestinationEndpointType> =
  s.enumOf<DestinationEndpointType>(DestinationEndpointType);
