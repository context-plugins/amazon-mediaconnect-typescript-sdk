import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A setting on the encoder that drives compression settings. This property only applies to video
 * media streams associated with outputs that use the ST 2110 JPEG XS protocol, if at least one
 * source on the flow uses the CDI protocol.
 */
export const EncoderProfileEncodingParametersRequest = {
  Main: "main",
  High: "high",
} as const;
export type EncoderProfileEncodingParametersRequest =
  | (typeof EncoderProfileEncodingParametersRequest)[keyof typeof EncoderProfileEncodingParametersRequest]
  | (string & {});

export const encoderProfileEncodingParametersRequestSchema: EnumSchema<EncoderProfileEncodingParametersRequest> =
  s.enumOf<EncoderProfileEncodingParametersRequest>(EncoderProfileEncodingParametersRequest);
