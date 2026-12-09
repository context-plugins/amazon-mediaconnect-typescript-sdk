import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveFlowSourceResponse = {
  /** The ARN of the flow that the source was removed from. */
  flowArn?: string;
  /** The ARN of the source that was removed. */
  sourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeFlowSourceResponseSchema: Schema<RemoveFlowSourceResponse> =
  s.object<RemoveFlowSourceResponse>(
    {
      flowArn: s.optional(s.string()),
      sourceArn: s.optional(s.string()),
      _keysMap: {
        flowArn: "FlowArn",
        sourceArn: "SourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
