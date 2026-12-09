import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the router input is configured for Regional or global routing. */
export const RoutingScope = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type RoutingScope = (typeof RoutingScope)[keyof typeof RoutingScope] | (string & {});

export const routingScopeSchema: EnumSchema<RoutingScope> = s.enumOf<RoutingScope>(RoutingScope);
