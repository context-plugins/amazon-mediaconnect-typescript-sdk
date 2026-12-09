import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RoutingScopeVariantNxguix = {
  Regional: "REGIONAL",
  Global: "GLOBAL",
} as const;
export type RoutingScopeVariantNxguix =
  | (typeof RoutingScopeVariantNxguix)[keyof typeof RoutingScopeVariantNxguix]
  | (string & {});

export const routingScopeVariantNxguixSchema: EnumSchema<RoutingScopeVariantNxguix> =
  s.enumOf<RoutingScopeVariantNxguix>(RoutingScopeVariantNxguix);
