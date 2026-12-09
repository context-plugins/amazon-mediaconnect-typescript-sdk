import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encoding profile to use when transcoding the NDI source content to a transport stream. You
 * can change this value while the flow is running.
 */
export const EncodingProfile = {
  DistributionH264Default: "DISTRIBUTION_H264_DEFAULT",
  ContributionH264Default: "CONTRIBUTION_H264_DEFAULT",
} as const;
export type EncodingProfile = (typeof EncodingProfile)[keyof typeof EncodingProfile] | (string & {});

export const encodingProfileSchema: EnumSchema<EncodingProfile> = s.enumOf<EncodingProfile>(EncodingProfile);
