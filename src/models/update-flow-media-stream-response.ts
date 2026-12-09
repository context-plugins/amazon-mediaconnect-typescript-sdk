import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaStreamSchema, type MediaStream } from "./media-stream.js";

export type UpdateFlowMediaStreamResponse = {
  /** The ARN of the flow that is associated with the media stream that you updated. */
  flowArn?: string;
  mediaStream?: MediaStream;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFlowMediaStreamResponseSchema: Schema<UpdateFlowMediaStreamResponse> =
  s.object<UpdateFlowMediaStreamResponse>(
    {
      flowArn: s.optional(s.string()),
      mediaStream: s.optional(s.lazy(() => mediaStreamSchema)),
      _keysMap: {
        flowArn: "FlowArn",
        mediaStream: "MediaStream",
      },
    },
    { additionalProperties: s.json() },
  );
