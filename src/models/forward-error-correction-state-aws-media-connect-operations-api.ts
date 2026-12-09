import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether forward error correction (FEC) is enabled for the source endpoint. */
export const ForwardErrorCorrectionStateAwsMediaConnectOperationsApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ForwardErrorCorrectionStateAwsMediaConnectOperationsApi =
  | (typeof ForwardErrorCorrectionStateAwsMediaConnectOperationsApi)[keyof typeof ForwardErrorCorrectionStateAwsMediaConnectOperationsApi]
  | (string & {});

export const forwardErrorCorrectionStateAwsMediaConnectOperationsApiSchema: EnumSchema<ForwardErrorCorrectionStateAwsMediaConnectOperationsApi> =
  s.enumOf<ForwardErrorCorrectionStateAwsMediaConnectOperationsApi>(
    ForwardErrorCorrectionStateAwsMediaConnectOperationsApi,
  );
