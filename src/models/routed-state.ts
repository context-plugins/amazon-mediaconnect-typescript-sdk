import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the association between the router output and its input. */
export const RoutedState = {
  Routed: "ROUTED",
  Routing: "ROUTING",
  Unrouted: "UNROUTED",
} as const;
export type RoutedState = (typeof RoutedState)[keyof typeof RoutedState] | (string & {});

export const routedStateSchema: EnumSchema<RoutedState> = s.enumOf<RoutedState>(RoutedState);
