import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteFlowResponseSchema,
  type StatusDeleteFlowResponse,
} from "./status-delete-flow-response.js";

export type DeleteFlowResponse = {
  /** The ARN of the flow that was deleted. */
  flowArn?: string;
  /** The status of the flow when the DeleteFlow process begins. */
  status?: StatusDeleteFlowResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFlowResponseSchema: Schema<DeleteFlowResponse> = s.object<DeleteFlowResponse>(
  {
    flowArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDeleteFlowResponseSchema)),
    _keysMap: {
      flowArn: "FlowArn",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
