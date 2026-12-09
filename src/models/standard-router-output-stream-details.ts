import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StandardRouterOutputStreamDetails = {
  /**
   * The IP address where the output stream will be sent. This is the destination address that will
   * receive the routed media content.
   */
  destinationIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardRouterOutputStreamDetailsSchema: Schema<StandardRouterOutputStreamDetails> =
  s.object<StandardRouterOutputStreamDetails>(
    {
      destinationIpAddress: s.optional(s.string()),
      _keysMap: {
        destinationIpAddress: "DestinationIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
