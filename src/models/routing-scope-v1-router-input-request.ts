import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the router input can be assigned to outputs in different Regions. REGIONAL
 * (default) - connects only to outputs in same Region. GLOBAL - connects to outputs in any Region.
 */
export const RoutingScopeV1RouterInputRequest = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type RoutingScopeV1RouterInputRequest =
  | (typeof RoutingScopeV1RouterInputRequest)[keyof typeof RoutingScopeV1RouterInputRequest]
  | (string & {});

export const routingScopeV1RouterInputRequestSchema: EnumSchema<RoutingScopeV1RouterInputRequest> =
  s.enumOf<RoutingScopeV1RouterInputRequest>(RoutingScopeV1RouterInputRequest);
