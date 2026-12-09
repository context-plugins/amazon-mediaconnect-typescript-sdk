import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveFlowMediaStreamResponse = {
  /** The ARN of the flow that was updated. */
  flowArn?: string;
  /** The name of the media stream that was removed. */
  mediaStreamName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeFlowMediaStreamResponseSchema: Schema<RemoveFlowMediaStreamResponse> =
  s.object<RemoveFlowMediaStreamResponse>(
    {
      flowArn: s.optional(s.string()),
      mediaStreamName: s.optional(s.string()),
      _keysMap: {
        flowArn: "FlowArn",
        mediaStreamName: "MediaStreamName",
      },
    },
    { additionalProperties: s.json() },
  );
