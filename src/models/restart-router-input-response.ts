import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateRestartRouterInputResponseSchema,
  type StateRestartRouterInputResponse,
} from "./state-restart-router-input-response.js";

export type RestartRouterInputResponse = {
  /** The ARN of the router input that was restarted. */
  arn: string;
  /** The name of the router input that was restarted. */
  name: string;
  /** The current state of the router input after the restart operation. */
  state: StateRestartRouterInputResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restartRouterInputResponseSchema: Schema<RestartRouterInputResponse> =
  s.object<RestartRouterInputResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateRestartRouterInputResponseSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
