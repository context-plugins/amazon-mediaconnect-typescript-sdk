import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RistRouterOutputConfiguration = {
  /** The destination IP address for the RIST protocol in the router output configuration. */
  destinationAddress: string;
  /** The destination port number for the RIST protocol in the router output configuration. */
  destinationPort: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ristRouterOutputConfigurationSchema: Schema<RistRouterOutputConfiguration> =
  s.object<RistRouterOutputConfiguration>(
    {
      destinationAddress: s.string(),
      destinationPort: s.int(),
      _keysMap: {
        destinationAddress: "DestinationAddress",
        destinationPort: "DestinationPort",
      },
    },
    { additionalProperties: s.json() },
  );
