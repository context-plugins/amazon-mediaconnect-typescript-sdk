import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether content quality analysis is enabled or disabled. */
export const ContentQualityAnalysisState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ContentQualityAnalysisState =
  | (typeof ContentQualityAnalysisState)[keyof typeof ContentQualityAnalysisState]
  | (string & {});

export const contentQualityAnalysisStateSchema: EnumSchema<ContentQualityAnalysisState> =
  s.enumOf<ContentQualityAnalysisState>(ContentQualityAnalysisState);
