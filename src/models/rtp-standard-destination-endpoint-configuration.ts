import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  forwardErrorCorrectionStateSchema,
  type ForwardErrorCorrectionState,
} from "./forward-error-correction-state.js";

export type RtpStandardDestinationEndpointConfiguration = {
  /** The IP address on which the destination endpoint receives content. */
  destinationAddress: string;
  /**
   * The port on which the destination endpoint receives content. The valid range is 1024 to 65531.
   */
  destinationIngestPort: number;
  /** Indicates whether forward error correction (FEC) is enabled for the destination endpoint. */
  forwardErrorCorrectionState: ForwardErrorCorrectionState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rtpStandardDestinationEndpointConfigurationSchema: Schema<RtpStandardDestinationEndpointConfiguration> =
  s.object<RtpStandardDestinationEndpointConfiguration>(
    {
      destinationAddress: s.string(),
      destinationIngestPort: s.int(),
      forwardErrorCorrectionState: forwardErrorCorrectionStateSchema,
      _keysMap: {
        destinationAddress: "DestinationAddress",
        destinationIngestPort: "DestinationIngestPort",
        forwardErrorCorrectionState: "ForwardErrorCorrectionState",
      },
    },
    { additionalProperties: s.json() },
  );
