import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaLivePipelineIdSchema, type MediaLivePipelineId } from "./media-live-pipeline-id.js";
import {
  mediaLiveTransitEncryptionSchema,
  type MediaLiveTransitEncryption,
} from "./media-live-transit-encryption.js";

export type MediaLiveChannelRouterInputConfiguration = {
  /** The ARN of the MediaLive channel to connect to this router input. */
  mediaLiveChannelArn?: string;
  /** The index of the MediaLive pipeline to connect to this router input. */
  mediaLivePipelineId?: MediaLivePipelineId;
  /** The name of the MediaLive channel output to connect to this router input. */
  mediaLiveChannelOutputName?: string;
  sourceTransitDecryption: MediaLiveTransitEncryption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaLiveChannelRouterInputConfigurationSchema: Schema<MediaLiveChannelRouterInputConfiguration> =
  s.object<MediaLiveChannelRouterInputConfiguration>(
    {
      mediaLiveChannelArn: s.optional(s.string()),
      mediaLivePipelineId: s.optional(s.lazy(() => mediaLivePipelineIdSchema)),
      mediaLiveChannelOutputName: s.optional(s.string()),
      sourceTransitDecryption: mediaLiveTransitEncryptionSchema,
      _keysMap: {
        mediaLiveChannelArn: "MediaLiveChannelArn",
        mediaLivePipelineId: "MediaLivePipelineId",
        mediaLiveChannelOutputName: "MediaLiveChannelOutputName",
        sourceTransitDecryption: "SourceTransitDecryption",
      },
    },
    { additionalProperties: s.json() },
  );
