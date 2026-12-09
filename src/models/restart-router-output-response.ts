import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateRestartRouterOutputResponseSchema,
  type StateRestartRouterOutputResponse,
} from "./state-restart-router-output-response.js";

export type RestartRouterOutputResponse = {
  /** The ARN of the router output that was restarted. */
  arn: string;
  /** The name of the router output that was restarted. */
  name: string;
  /** The current state of the router output after the restart operation. */
  state: StateRestartRouterOutputResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restartRouterOutputResponseSchema: Schema<RestartRouterOutputResponse> =
  s.object<RestartRouterOutputResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateRestartRouterOutputResponseSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
