import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputSchema, type Output } from "./output.js";

export type UpdateFlowOutputResponse = {
  /** The ARN of the flow that is associated with the updated output. */
  flowArn?: string;
  output?: Output;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFlowOutputResponseSchema: Schema<UpdateFlowOutputResponse> =
  s.object<UpdateFlowOutputResponse>(
    {
      flowArn: s.optional(s.string()),
      output: s.optional(s.lazy(() => outputSchema)),
      _keysMap: {
        flowArn: "FlowArn",
        output: "Output",
      },
    },
    { additionalProperties: s.json() },
  );
