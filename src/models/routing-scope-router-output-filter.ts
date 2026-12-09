import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RoutingScopeRouterOutputFilter = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type RoutingScopeRouterOutputFilter =
  | (typeof RoutingScopeRouterOutputFilter)[keyof typeof RoutingScopeRouterOutputFilter]
  | (string & {});

export const routingScopeRouterOutputFilterSchema: EnumSchema<RoutingScopeRouterOutputFilter> =
  s.enumOf<RoutingScopeRouterOutputFilter>(RoutingScopeRouterOutputFilter);
