import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputSchema, type Output } from "./output.js";

export type AddFlowOutputsResponse = {
  /** The ARN of the flow that these outputs were added to. */
  flowArn?: string;
  /** The details of the newly added outputs. */
  outputs?: Output[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addFlowOutputsResponseSchema: Schema<AddFlowOutputsResponse> = s.object<AddFlowOutputsResponse>(
  {
    flowArn: s.optional(s.string()),
    outputs: s.optional(s.array(s.lazy(() => outputSchema))),
    _keysMap: {
      flowArn: "FlowArn",
      outputs: "Outputs",
    },
  },
  { additionalProperties: s.json() },
);
