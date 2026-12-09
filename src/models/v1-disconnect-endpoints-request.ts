import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DisconnectEndpointsRequest = {
  /** The Amazon Resource Name (ARN) of the source endpoint to disconnect. */
  sourceEndpointArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DisconnectEndpointsRequestSchema: Schema<V1DisconnectEndpointsRequest> =
  s.object<V1DisconnectEndpointsRequest>(
    {
      sourceEndpointArn: s.string(),
      _keysMap: {
        sourceEndpointArn: "SourceEndpointArn",
      },
    },
    { additionalProperties: s.json() },
  );
