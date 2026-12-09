import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encoderProfileEncodingParametersRequestSchema,
  type EncoderProfileEncodingParametersRequest,
} from "./encoder-profile-encoding-parameters-request.js";

export type EncodingParametersRequest = {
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
   * media streams associated with outputs that use the ST 2110 JPEG XS protocol, if at least one
   * source on the flow uses the CDI protocol.
   */
  encoderProfile: EncoderProfileEncodingParametersRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encodingParametersRequestSchema: Schema<EncodingParametersRequest> =
  s.object<EncodingParametersRequest>(
    {
      compressionFactor: s.float64(),
      encoderProfile: encoderProfileEncodingParametersRequestSchema,
      _keysMap: {
        compressionFactor: "CompressionFactor",
        encoderProfile: "EncoderProfile",
      },
    },
    { additionalProperties: s.json() },
  );
