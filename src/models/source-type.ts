import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of source. This value is either owned (originated somewhere other than an MediaConnect
 * flow owned by another Amazon Web Services account) or entitled (originated at a MediaConnect flow
 * owned by another Amazon Web Services account).
 */
export const SourceType = {
  Owned: "OWNED",
  Entitled: "ENTITLED",
} as const;
export type SourceType = (typeof SourceType)[keyof typeof SourceType] | (string & {});

export const sourceTypeSchema: EnumSchema<SourceType> = s.enumOf<SourceType>(SourceType);
