import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the router output is configured for Regional or global routing. */
export const RoutingScopeVariantOnvndg = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type RoutingScopeVariantOnvndg =
  | (typeof RoutingScopeVariantOnvndg)[keyof typeof RoutingScopeVariantOnvndg]
  | (string & {});

export const routingScopeVariantOnvndgSchema: EnumSchema<RoutingScopeVariantOnvndg> =
  s.enumOf<RoutingScopeVariantOnvndg>(RoutingScopeVariantOnvndg);
