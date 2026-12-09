import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the connected source endpoint. */
export const SourceEndpointType = {
  Standard: "STANDARD",
  RouterOutput: "ROUTER_OUTPUT",
} as const;
export type SourceEndpointType = (typeof SourceEndpointType)[keyof typeof SourceEndpointType] | (string & {});

export const sourceEndpointTypeSchema: EnumSchema<SourceEndpointType> =
  s.enumOf<SourceEndpointType>(SourceEndpointType);
