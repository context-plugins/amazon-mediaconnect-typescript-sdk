import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaStreamSchema, type MediaStream } from "./media-stream.js";

export type AddFlowMediaStreamsResponse = {
  /** The ARN of the flow that you added media streams to. */
  flowArn?: string;
  /** The media streams that you added to the flow. */
  mediaStreams?: MediaStream[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addFlowMediaStreamsResponseSchema: Schema<AddFlowMediaStreamsResponse> =
  s.object<AddFlowMediaStreamsResponse>(
    {
      flowArn: s.optional(s.string()),
      mediaStreams: s.optional(s.array(s.lazy(() => mediaStreamSchema))),
      _keysMap: {
        flowArn: "FlowArn",
        mediaStreams: "MediaStreams",
      },
    },
    { additionalProperties: s.json() },
  );
