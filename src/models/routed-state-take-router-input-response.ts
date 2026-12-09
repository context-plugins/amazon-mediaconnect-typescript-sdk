import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the association between the router input and output. */
export const RoutedStateTakeRouterInputResponse = {
  Routed: "ROUTED",
  Routing: "ROUTING",
  Unrouted: "UNROUTED",
} as const;
export type RoutedStateTakeRouterInputResponse =
  | (typeof RoutedStateTakeRouterInputResponse)[keyof typeof RoutedStateTakeRouterInputResponse]
  | (string & {});

export const routedStateTakeRouterInputResponseSchema: EnumSchema<RoutedStateTakeRouterInputResponse> =
  s.enumOf<RoutedStateTakeRouterInputResponse>(RoutedStateTakeRouterInputResponse);
