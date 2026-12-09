import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encoding range of the video. */
export const Range = {
  Narrow: "NARROW",
  Full: "FULL",
  Fullprotect: "FULLPROTECT",
} as const;
export type Range = (typeof Range)[keyof typeof Range] | (string & {});

export const rangeSchema: EnumSchema<Range> = s.enumOf<Range>(Range);
