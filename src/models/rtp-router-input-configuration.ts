import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { forwardErrorCorrectionSchema, type ForwardErrorCorrection } from "./forward-error-correction.js";

export type RtpRouterInputConfiguration = {
  /** The port number used for the RTP protocol in the router input configuration. */
  port: number;
  /**
   * The state of forward error correction for the RTP protocol in the router input configuration.
   */
  forwardErrorCorrection?: ForwardErrorCorrection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rtpRouterInputConfigurationSchema: Schema<RtpRouterInputConfiguration> =
  s.object<RtpRouterInputConfiguration>(
    {
      port: s.int(),
      forwardErrorCorrection: s.optional(s.lazy(() => forwardErrorCorrectionSchema)),
      _keysMap: {
        port: "Port",
        forwardErrorCorrection: "ForwardErrorCorrection",
      },
    },
    { additionalProperties: s.json() },
  );
