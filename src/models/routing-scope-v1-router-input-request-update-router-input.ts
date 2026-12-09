import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the router input can be assigned to outputs in different Regions. REGIONAL
 * (default) - can be assigned only to outputs in the same Region. GLOBAL - can be assigned to
 * outputs in any Region.
 */
export const RoutingScopeV1RouterInputRequestUpdateRouterInput = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type RoutingScopeV1RouterInputRequestUpdateRouterInput =
  | (typeof RoutingScopeV1RouterInputRequestUpdateRouterInput)[keyof typeof RoutingScopeV1RouterInputRequestUpdateRouterInput]
  | (string & {});

export const routingScopeV1RouterInputRequestUpdateRouterInputSchema: EnumSchema<RoutingScopeV1RouterInputRequestUpdateRouterInput> =
  s.enumOf<RoutingScopeV1RouterInputRequestUpdateRouterInput>(
    RoutingScopeV1RouterInputRequestUpdateRouterInput,
  );
