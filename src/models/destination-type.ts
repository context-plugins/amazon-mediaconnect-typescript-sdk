import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the destination endpoint. Valid values include the following: STANDARD – A
 * destination endpoint that represents an external destination over a standard protocol, such as
 * RTP, RIST, or SRT. ROUTER_INPUT – A destination endpoint that represents a router input.
 */
export const DestinationType = {
  Standard: "STANDARD",
  RouterInput: "ROUTER_INPUT",
} as const;
export type DestinationType = (typeof DestinationType)[keyof typeof DestinationType] | (string & {});

export const destinationTypeSchema: EnumSchema<DestinationType> = s.enumOf<DestinationType>(DestinationType);
