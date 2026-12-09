import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusStopFlowResponseSchema, type StatusStopFlowResponse } from "./status-stop-flow-response.js";

export type StopFlowResponse = {
  /** The ARN of the flow that you stopped. */
  flowArn?: string;
  /** The status of the flow when the StopFlow process begins. */
  status?: StatusStopFlowResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopFlowResponseSchema: Schema<StopFlowResponse> = s.object<StopFlowResponse>(
  {
    flowArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusStopFlowResponseSchema)),
    _keysMap: {
      flowArn: "FlowArn",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
