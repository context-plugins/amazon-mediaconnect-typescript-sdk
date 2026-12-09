import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentQualityAnalysisFeatureConfigurationSchema,
  type ContentQualityAnalysisFeatureConfiguration,
} from "./content-quality-analysis-feature-configuration.js";

/** Exactly one member is set. */
export type RouterContentQualityAnalysisConfiguration = {
  contentLevel?: ContentQualityAnalysisFeatureConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerContentQualityAnalysisConfigurationSchema: Schema<RouterContentQualityAnalysisConfiguration> =
  s.object<RouterContentQualityAnalysisConfiguration>(
    {
      contentLevel: s.optional(s.lazy(() => contentQualityAnalysisFeatureConfigurationSchema)),
      _keysMap: {
        contentLevel: "ContentLevel",
      },
    },
    { additionalProperties: s.json() },
  );
