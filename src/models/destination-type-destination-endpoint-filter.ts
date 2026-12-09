import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DestinationTypeDestinationEndpointFilter = {
  Standard: "STANDARD",
  RouterInput: "ROUTER_INPUT",
} as const;
export type DestinationTypeDestinationEndpointFilter =
  | (typeof DestinationTypeDestinationEndpointFilter)[keyof typeof DestinationTypeDestinationEndpointFilter]
  | (string & {});

export const destinationTypeDestinationEndpointFilterSchema: EnumSchema<DestinationTypeDestinationEndpointFilter> =
  s.enumOf<DestinationTypeDestinationEndpointFilter>(DestinationTypeDestinationEndpointFilter);
