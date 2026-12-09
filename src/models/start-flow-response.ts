import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusStartFlowResponseSchema, type StatusStartFlowResponse } from "./status-start-flow-response.js";

export type StartFlowResponse = {
  /** The ARN of the flow that you started. */
  flowArn?: string;
  /** The status of the flow when the StartFlow process begins. */
  status?: StatusStartFlowResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startFlowResponseSchema: Schema<StartFlowResponse> = s.object<StartFlowResponse>(
  {
    flowArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusStartFlowResponseSchema)),
    _keysMap: {
      flowArn: "FlowArn",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
