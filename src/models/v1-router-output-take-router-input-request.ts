import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1RouterOutputTakeRouterInputRequest = {
  /**
   * The Amazon Resource Name (ARN) of the router input that you want to associate with a router
   * output.
   */
  routerInputArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterOutputTakeRouterInputRequestSchema: Schema<V1RouterOutputTakeRouterInputRequest> =
  s.object<V1RouterOutputTakeRouterInputRequest>(
    {
      routerInputArn: s.optional(s.string()),
      _keysMap: {
        routerInputArn: "RouterInputArn",
      },
    },
    { additionalProperties: s.json() },
  );
