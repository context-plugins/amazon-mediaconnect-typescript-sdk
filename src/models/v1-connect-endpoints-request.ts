import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1ConnectEndpointsRequest = {
  /** The Amazon Resource Name (ARN) of the source endpoint to connect. */
  sourceEndpointArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1ConnectEndpointsRequestSchema: Schema<V1ConnectEndpointsRequest> =
  s.object<V1ConnectEndpointsRequest>(
    {
      sourceEndpointArn: s.string(),
      _keysMap: {
        sourceEndpointArn: "SourceEndpointArn",
      },
    },
    { additionalProperties: s.json() },
  );
