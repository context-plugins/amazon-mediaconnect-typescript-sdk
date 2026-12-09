import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routedStateTakeRouterInputResponseSchema,
  type RoutedStateTakeRouterInputResponse,
} from "./routed-state-take-router-input-response.js";

export type TakeRouterInputResponse = {
  /** The state of the association between the router input and output. */
  routedState: RoutedStateTakeRouterInputResponse;
  /** The ARN of the associated router output. */
  routerOutputArn: string;
  /** The name of the associated router output. */
  routerOutputName: string;
  /** The ARN of the associated router input. */
  routerInputArn?: string;
  /** The name of the associated router input. */
  routerInputName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const takeRouterInputResponseSchema: Schema<TakeRouterInputResponse> =
  s.object<TakeRouterInputResponse>(
    {
      routedState: routedStateTakeRouterInputResponseSchema,
      routerOutputArn: s.string(),
      routerOutputName: s.string(),
      routerInputArn: s.optional(s.string()),
      routerInputName: s.optional(s.string()),
      _keysMap: {
        routedState: "RoutedState",
        routerOutputArn: "RouterOutputArn",
        routerOutputName: "RouterOutputName",
        routerInputArn: "RouterInputArn",
        routerInputName: "RouterInputName",
      },
    },
    { additionalProperties: s.json() },
  );
