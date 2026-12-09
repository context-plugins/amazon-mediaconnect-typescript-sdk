import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format that will be used to encode the data. For ancillary data streams, set the encoding
 * name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set
 * the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.
 */
export const EncodingNameMediaStreamOutputConfigurationRequest = {
  Jxsv: "jxsv",
  Raw: "raw",
  Smpte291: "smpte291",
  Pcm: "pcm",
} as const;
export type EncodingNameMediaStreamOutputConfigurationRequest =
  | (typeof EncodingNameMediaStreamOutputConfigurationRequest)[keyof typeof EncodingNameMediaStreamOutputConfigurationRequest]
  | (string & {});

export const encodingNameMediaStreamOutputConfigurationRequestSchema: EnumSchema<EncodingNameMediaStreamOutputConfigurationRequest> =
  s.enumOf<EncodingNameMediaStreamOutputConfigurationRequest>(
    EncodingNameMediaStreamOutputConfigurationRequest,
  );
