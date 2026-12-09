import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the router output can take inputs that are in different Regions. REGIONAL
 * (default) - can only take inputs from same Region. GLOBAL - can take inputs from any Region.
 */
export const RoutingScopeV1RouterOutputRequest = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type RoutingScopeV1RouterOutputRequest =
  | (typeof RoutingScopeV1RouterOutputRequest)[keyof typeof RoutingScopeV1RouterOutputRequest]
  | (string & {});

export const routingScopeV1RouterOutputRequestSchema: EnumSchema<RoutingScopeV1RouterOutputRequest> =
  s.enumOf<RoutingScopeV1RouterOutputRequest>(RoutingScopeV1RouterOutputRequest);
