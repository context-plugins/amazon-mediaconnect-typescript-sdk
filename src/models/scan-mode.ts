import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of compression that was used to smooth the video’s appearance. */
export const ScanMode = {
  Progressive: "progressive",
  Interlace: "interlace",
  ProgressiveSegmentedFrame: "progressive-segmented-frame",
} as const;
export type ScanMode = (typeof ScanMode)[keyof typeof ScanMode] | (string & {});

export const scanModeSchema: EnumSchema<ScanMode> = s.enumOf<ScanMode>(ScanMode);
