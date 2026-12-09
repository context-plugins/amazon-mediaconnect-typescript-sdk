import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RoutingScopeRouterInputFilter = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type RoutingScopeRouterInputFilter =
  | (typeof RoutingScopeRouterInputFilter)[keyof typeof RoutingScopeRouterInputFilter]
  | (string & {});

export const routingScopeRouterInputFilterSchema: EnumSchema<RoutingScopeRouterInputFilter> =
  s.enumOf<RoutingScopeRouterInputFilter>(RoutingScopeRouterInputFilter);
