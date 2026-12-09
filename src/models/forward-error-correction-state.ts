import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether forward error correction (FEC) is enabled for the destination endpoint. */
export const ForwardErrorCorrectionState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ForwardErrorCorrectionState =
  | (typeof ForwardErrorCorrectionState)[keyof typeof ForwardErrorCorrectionState]
  | (string & {});

export const forwardErrorCorrectionStateSchema: EnumSchema<ForwardErrorCorrectionState> =
  s.enumOf<ForwardErrorCorrectionState>(ForwardErrorCorrectionState);
