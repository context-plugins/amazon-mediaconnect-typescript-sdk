import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SourceTypeSourceEndpointFilter = {
  Standard: "STANDARD",
  RouterOutput: "ROUTER_OUTPUT",
} as const;
export type SourceTypeSourceEndpointFilter =
  | (typeof SourceTypeSourceEndpointFilter)[keyof typeof SourceTypeSourceEndpointFilter]
  | (string & {});

export const sourceTypeSourceEndpointFilterSchema: EnumSchema<SourceTypeSourceEndpointFilter> =
  s.enumOf<SourceTypeSourceEndpointFilter>(SourceTypeSourceEndpointFilter);
