import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of source failover on the flow. If the state is inactive, the flow can have only one
 * source. If the state is active, the flow can have one or two sources.
 */
export const StateVariantBurwnu = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateVariantBurwnu = (typeof StateVariantBurwnu)[keyof typeof StateVariantBurwnu] | (string & {});

export const stateVariantBurwnuSchema: EnumSchema<StateVariantBurwnu> =
  s.enumOf<StateVariantBurwnu>(StateVariantBurwnu);
