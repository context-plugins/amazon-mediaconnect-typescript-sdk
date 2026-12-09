import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of forward error correction for the RTP protocol in the router output configuration.
 */
export const ForwardErrorCorrectionRtpRouterOutputConfiguration = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ForwardErrorCorrectionRtpRouterOutputConfiguration =
  | (typeof ForwardErrorCorrectionRtpRouterOutputConfiguration)[keyof typeof ForwardErrorCorrectionRtpRouterOutputConfiguration]
  | (string & {});

export const forwardErrorCorrectionRtpRouterOutputConfigurationSchema: EnumSchema<ForwardErrorCorrectionRtpRouterOutputConfiguration> =
  s.enumOf<ForwardErrorCorrectionRtpRouterOutputConfiguration>(
    ForwardErrorCorrectionRtpRouterOutputConfiguration,
  );
