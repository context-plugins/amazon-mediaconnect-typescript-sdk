import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateStopRouterOutputResponseSchema,
  type StateStopRouterOutputResponse,
} from "./state-stop-router-output-response.js";

export type StopRouterOutputResponse = {
  /** The ARN of the router output that was stopped. */
  arn: string;
  /** The name of the router output that was stopped. */
  name: string;
  /** The current state of the router output after being stopped. */
  state: StateStopRouterOutputResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopRouterOutputResponseSchema: Schema<StopRouterOutputResponse> =
  s.object<StopRouterOutputResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateStopRouterOutputResponseSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
