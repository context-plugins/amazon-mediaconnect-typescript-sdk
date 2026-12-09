import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encodingProfileSchema, type EncodingProfile } from "./encoding-profile.js";

export type EncodingConfig = {
  /**
   * The encoding profile to use when transcoding the NDI source content to a transport stream. You
   * can change this value while the flow is running.
   */
  encodingProfile?: EncodingProfile;
  /**
   * The maximum video bitrate to use when transcoding the NDI source to a transport stream. This
   * parameter enables you to override the default video bitrate within the encoding profile's
   * supported range. The supported range is 10,000,000 - 50,000,000 bits per second (bps). If you
   * don't specify a value, MediaConnect uses the default value of 20,000,000 bps.
   */
  videoMaxBitrate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encodingConfigSchema: Schema<EncodingConfig> = s.object<EncodingConfig>(
  {
    encodingProfile: s.optional(s.lazy(() => encodingProfileSchema)),
    videoMaxBitrate: s.optional(s.int()),
    _keysMap: {
      encodingProfile: "EncodingProfile",
      videoMaxBitrate: "VideoMaxBitrate",
    },
  },
  { additionalProperties: s.json() },
);
