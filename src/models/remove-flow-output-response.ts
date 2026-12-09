import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveFlowOutputResponse = {
  /** The ARN of the flow that the output was removed from. */
  flowArn?: string;
  /** The ARN of the output that was removed. */
  outputArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeFlowOutputResponseSchema: Schema<RemoveFlowOutputResponse> =
  s.object<RemoveFlowOutputResponse>(
    {
      flowArn: s.optional(s.string()),
      outputArn: s.optional(s.string()),
      _keysMap: {
        flowArn: "FlowArn",
        outputArn: "OutputArn",
      },
    },
    { additionalProperties: s.json() },
  );
