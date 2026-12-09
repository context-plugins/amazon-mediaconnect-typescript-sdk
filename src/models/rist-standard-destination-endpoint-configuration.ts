import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RistStandardDestinationEndpointConfiguration = {
  /** The IP address on which the destination endpoint receives content. */
  destinationAddress: string;
  /**
   * The port on which the destination endpoint receives content. The valid range is 1024 to 65531.
   */
  destinationIngestPort: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ristStandardDestinationEndpointConfigurationSchema: Schema<RistStandardDestinationEndpointConfiguration> =
  s.object<RistStandardDestinationEndpointConfiguration>(
    {
      destinationAddress: s.string(),
      destinationIngestPort: s.int(),
      _keysMap: {
        destinationAddress: "DestinationAddress",
        destinationIngestPort: "DestinationIngestPort",
      },
    },
    { additionalProperties: s.json() },
  );
