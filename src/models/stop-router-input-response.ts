import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateStopRouterInputResponseSchema,
  type StateStopRouterInputResponse,
} from "./state-stop-router-input-response.js";

export type StopRouterInputResponse = {
  /** The ARN of the router input that was stopped. */
  arn: string;
  /** The name of the router input that was stopped. */
  name: string;
  /** The current state of the router input after being stopped. */
  state: StateStopRouterInputResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopRouterInputResponseSchema: Schema<StopRouterInputResponse> =
  s.object<StopRouterInputResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateStopRouterInputResponseSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
