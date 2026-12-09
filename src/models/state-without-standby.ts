import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the router network interface. */
export const StateWithoutStandby = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Error: "ERROR",
  Recovering: "RECOVERING",
} as const;
export type StateWithoutStandby =
  | (typeof StateWithoutStandby)[keyof typeof StateWithoutStandby]
  | (string & {});

export const stateWithoutStandbySchema: EnumSchema<StateWithoutStandby> =
  s.enumOf<StateWithoutStandby>(StateWithoutStandby);
