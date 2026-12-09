import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowSchema, type Flow } from "./flow.js";
import { messagesSchema, type Messages } from "./messages.js";

export type DescribeFlowResponse = {
  flow?: Flow;
  messages?: Messages;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowResponseSchema: Schema<DescribeFlowResponse> = s.object<DescribeFlowResponse>(
  {
    flow: s.optional(s.lazy(() => flowSchema)),
    messages: s.optional(s.lazy(() => messagesSchema)),
    _keysMap: {
      flow: "Flow",
      messages: "Messages",
    },
  },
  { additionalProperties: s.json() },
);
