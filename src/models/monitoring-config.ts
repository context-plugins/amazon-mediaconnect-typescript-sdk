import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioMonitoringSettingSchema, type AudioMonitoringSetting } from "./audio-monitoring-setting.js";
import {
  contentQualityAnalysisStateSchema,
  type ContentQualityAnalysisState,
} from "./content-quality-analysis-state.js";
import { thumbnailStateSchema, type ThumbnailState } from "./thumbnail-state.js";
import { videoMonitoringSettingSchema, type VideoMonitoringSetting } from "./video-monitoring-setting.js";

export type MonitoringConfig = {
  /** Indicates whether thumbnails are enabled or disabled. */
  thumbnailState?: ThumbnailState;
  /** Contains the settings for audio stream metrics monitoring. */
  audioMonitoringSettings?: AudioMonitoringSetting[];
  /** Indicates whether content quality analysis is enabled or disabled. */
  contentQualityAnalysisState?: ContentQualityAnalysisState;
  /** Contains the settings for video stream metrics monitoring. */
  videoMonitoringSettings?: VideoMonitoringSetting[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitoringConfigSchema: Schema<MonitoringConfig> = s.object<MonitoringConfig>(
  {
    thumbnailState: s.optional(s.lazy(() => thumbnailStateSchema)),
    audioMonitoringSettings: s.optional(s.array(s.lazy(() => audioMonitoringSettingSchema))),
    contentQualityAnalysisState: s.optional(s.lazy(() => contentQualityAnalysisStateSchema)),
    videoMonitoringSettings: s.optional(s.array(s.lazy(() => videoMonitoringSettingSchema))),
    _keysMap: {
      thumbnailState: "ThumbnailState",
      audioMonitoringSettings: "AudioMonitoringSettings",
      contentQualityAnalysisState: "ContentQualityAnalysisState",
      videoMonitoringSettings: "VideoMonitoringSettings",
    },
  },
  { additionalProperties: s.json() },
);
