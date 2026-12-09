import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectEndpointsResponse = {
  /** The Amazon Resource Name (ARN) of the connected destination endpoint. */
  destinationEndpointArn: string;
  /** The name of the connected destination endpoint. */
  destinationEndpointName: string;
  /** The Amazon Resource Name (ARN) of the connected source endpoint. */
  sourceEndpointArn: string;
  /** The name of the connected source endpoint. */
  sourceEndpointName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectEndpointsResponseSchema: Schema<ConnectEndpointsResponse> =
  s.object<ConnectEndpointsResponse>(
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
