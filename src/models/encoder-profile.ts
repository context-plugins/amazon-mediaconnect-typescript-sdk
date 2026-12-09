import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A setting on the encoder that drives compression settings. This property only applies to video
 * media streams associated with outputs that use the ST 2110 JPEG XS protocol, with a flow source
 * that uses the CDI protocol.
 */
export const EncoderProfile = {
  Main: "main",
  High: "high",
} as const;
export type EncoderProfile = (typeof EncoderProfile)[keyof typeof EncoderProfile] | (string & {});

export const encoderProfileSchema: EnumSchema<EncoderProfile> = s.enumOf<EncoderProfile>(EncoderProfile);
