import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The index of the MediaLive pipeline to connect to this router output. */
export const MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration = {
  Pipeline0: "PIPELINE_0",
  Pipeline1: "PIPELINE_1",
} as const;
export type MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration =
  | (typeof MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration)[keyof typeof MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration]
  | (string & {});

export const mediaLivePipelineIdMediaLiveInputRouterOutputConfigurationSchema: EnumSchema<MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration> =
  s.enumOf<MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration>(
    MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration,
  );
