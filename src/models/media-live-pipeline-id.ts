import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The index of the MediaLive pipeline to connect to this router input. */
export const MediaLivePipelineId = {
  Pipeline0: "PIPELINE_0",
  Pipeline1: "PIPELINE_1",
} as const;
export type MediaLivePipelineId =
  | (typeof MediaLivePipelineId)[keyof typeof MediaLivePipelineId]
  | (string & {});

export const mediaLivePipelineIdSchema: EnumSchema<MediaLivePipelineId> =
  s.enumOf<MediaLivePipelineId>(MediaLivePipelineId);
