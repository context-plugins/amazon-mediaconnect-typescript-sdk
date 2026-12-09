import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encoderProfileSchema, type EncoderProfile } from "./encoder-profile.js";

export type EncodingParameters = {
  /**
   * A value that is used to calculate compression for an output. The bitrate of the output is
   * calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This
   * property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that
   * uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0,
   * inclusive.
   */
  compressionFactor: number;
  /**
   * A setting on the encoder that drives compression settings. This property only applies to video
   * media streams associated with outputs that use the ST 2110 JPEG XS protocol, with a flow source
   * that uses the CDI protocol.
   */
  encoderProfile: EncoderProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encodingParametersSchema: Schema<EncodingParameters> = s.object<EncodingParameters>(
  {
    compressionFactor: s.float64(),
    encoderProfile: encoderProfileSchema,
    _keysMap: {
      compressionFactor: "CompressionFactor",
      encoderProfile: "EncoderProfile",
    },
  },
  { additionalProperties: s.json() },
);
