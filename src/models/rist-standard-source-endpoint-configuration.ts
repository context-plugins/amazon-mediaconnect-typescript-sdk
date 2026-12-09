import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RistStandardSourceEndpointConfiguration = {
  /** The port on the destination that receives the content. The valid range is 3000 to 30000. */
  destinationIngestPort: number;
  /**
   * The amount of time, in milliseconds, that the source endpoint allows for recovering lost
   * packets. The valid range is 10 to 10000.
   */
  recoveryLatencyMilliseconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ristStandardSourceEndpointConfigurationSchema: Schema<RistStandardSourceEndpointConfiguration> =
  s.object<RistStandardSourceEndpointConfiguration>(
    {
      destinationIngestPort: s.int(),
      recoveryLatencyMilliseconds: s.int(),
      _keysMap: {
        destinationIngestPort: "DestinationIngestPort",
        recoveryLatencyMilliseconds: "RecoveryLatencyMilliseconds",
      },
    },
    { additionalProperties: s.json() },
  );
