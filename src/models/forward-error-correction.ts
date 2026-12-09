import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of forward error correction for the RTP protocol in the router input configuration. */
export const ForwardErrorCorrection = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ForwardErrorCorrection =
  | (typeof ForwardErrorCorrection)[keyof typeof ForwardErrorCorrection]
  | (string & {});

export const forwardErrorCorrectionSchema: EnumSchema<ForwardErrorCorrection> =
  s.enumOf<ForwardErrorCorrection>(ForwardErrorCorrection);
