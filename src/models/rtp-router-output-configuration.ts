import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  forwardErrorCorrectionRtpRouterOutputConfigurationSchema,
  type ForwardErrorCorrectionRtpRouterOutputConfiguration,
} from "./forward-error-correction-rtp-router-output-configuration.js";

export type RtpRouterOutputConfiguration = {
  /** The destination IP address for the RTP protocol in the router output configuration. */
  destinationAddress: string;
  /** The destination port number for the RTP protocol in the router output configuration. */
  destinationPort: number;
  /**
   * The state of forward error correction for the RTP protocol in the router output configuration.
   */
  forwardErrorCorrection?: ForwardErrorCorrectionRtpRouterOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rtpRouterOutputConfigurationSchema: Schema<RtpRouterOutputConfiguration> =
  s.object<RtpRouterOutputConfiguration>(
    {
      destinationAddress: s.string(),
      destinationPort: s.int(),
      forwardErrorCorrection: s.optional(
        s.lazy(() => forwardErrorCorrectionRtpRouterOutputConfigurationSchema),
      ),
      _keysMap: {
        destinationAddress: "DestinationAddress",
        destinationPort: "DestinationPort",
        forwardErrorCorrection: "ForwardErrorCorrection",
      },
    },
    { additionalProperties: s.json() },
  );
