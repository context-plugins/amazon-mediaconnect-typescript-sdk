import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addMediaStreamRequestSchema, type AddMediaStreamRequest } from "./add-media-stream-request.js";

export type V1FlowsMediaStreamsRequest = {
  /** The media streams that you want to add to the flow. */
  mediaStreams: AddMediaStreamRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsMediaStreamsRequestSchema: Schema<V1FlowsMediaStreamsRequest> =
  s.object<V1FlowsMediaStreamsRequest>(
    {
      mediaStreams: s.array(s.lazy(() => addMediaStreamRequestSchema)),
      _keysMap: {
        mediaStreams: "MediaStreams",
      },
    },
    { additionalProperties: s.json() },
  );
