import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  forwardErrorCorrectionStateAwsMediaConnectOperationsApiSchema,
  type ForwardErrorCorrectionStateAwsMediaConnectOperationsApi,
} from "./forward-error-correction-state-aws-media-connect-operations-api.js";

export type RtpStandardSourceEndpointConfiguration = {
  /** The port on the destination that receives the content. The valid range is 3000 to 30000. */
  destinationIngestPort: number;
  /** Indicates whether forward error correction (FEC) is enabled for the source endpoint. */
  forwardErrorCorrectionState: ForwardErrorCorrectionStateAwsMediaConnectOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rtpStandardSourceEndpointConfigurationSchema: Schema<RtpStandardSourceEndpointConfiguration> =
  s.object<RtpStandardSourceEndpointConfiguration>(
    {
      destinationIngestPort: s.int(),
      forwardErrorCorrectionState: forwardErrorCorrectionStateAwsMediaConnectOperationsApiSchema,
      _keysMap: {
        destinationIngestPort: "DestinationIngestPort",
        forwardErrorCorrectionState: "ForwardErrorCorrectionState",
      },
    },
    { additionalProperties: s.json() },
  );
