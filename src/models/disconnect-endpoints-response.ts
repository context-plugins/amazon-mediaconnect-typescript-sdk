import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisconnectEndpointsResponse = {
  /** The Amazon Resource Name (ARN) of the disconnected destination endpoint. */
  destinationEndpointArn: string;
  /** The name of the disconnected destination endpoint. */
  destinationEndpointName: string;
  /** The Amazon Resource Name (ARN) of the disconnected source endpoint. */
  sourceEndpointArn: string;
  /** The name of the disconnected source endpoint. */
  sourceEndpointName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disconnectEndpointsResponseSchema: Schema<DisconnectEndpointsResponse> =
  s.object<DisconnectEndpointsResponse>(
    {
      destinationEndpointArn: s.string(),
      destinationEndpointName: s.string(),
      sourceEndpointArn: s.string(),
      sourceEndpointName: s.string(),
      _keysMap: {
        destinationEndpointArn: "DestinationEndpointArn",
        destinationEndpointName: "DestinationEndpointName",
        sourceEndpointArn: "SourceEndpointArn",
        sourceEndpointName: "SourceEndpointName",
      },
    },
    { additionalProperties: s.json() },
  );
