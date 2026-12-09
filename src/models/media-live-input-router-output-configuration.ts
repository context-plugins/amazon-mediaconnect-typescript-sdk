import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaLivePipelineIdMediaLiveInputRouterOutputConfigurationSchema,
  type MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration,
} from "./media-live-pipeline-id-media-live-input-router-output-configuration.js";
import {
  mediaLiveTransitEncryptionSchema,
  type MediaLiveTransitEncryption,
} from "./media-live-transit-encryption.js";

export type MediaLiveInputRouterOutputConfiguration = {
  /** The ARN of the MediaLive input to connect to this router output. */
  mediaLiveInputArn?: string;
  /** The index of the MediaLive pipeline to connect to this router output. */
  mediaLivePipelineId?: MediaLivePipelineIdMediaLiveInputRouterOutputConfiguration;
  destinationTransitEncryption: MediaLiveTransitEncryption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaLiveInputRouterOutputConfigurationSchema: Schema<MediaLiveInputRouterOutputConfiguration> =
  s.object<MediaLiveInputRouterOutputConfiguration>(
    {
      mediaLiveInputArn: s.optional(s.string()),
      mediaLivePipelineId: s.optional(
        s.lazy(() => mediaLivePipelineIdMediaLiveInputRouterOutputConfigurationSchema),
      ),
      destinationTransitEncryption: mediaLiveTransitEncryptionSchema,
      _keysMap: {
        mediaLiveInputArn: "MediaLiveInputArn",
        mediaLivePipelineId: "MediaLivePipelineId",
        destinationTransitEncryption: "DestinationTransitEncryption",
      },
    },
    { additionalProperties: s.json() },
  );
