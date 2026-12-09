import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the instance. */
export const InstanceState = {
  Registering: "REGISTERING",
  Active: "ACTIVE",
  Deregistering: "DEREGISTERING",
  Deregistered: "DEREGISTERED",
  RegistrationError: "REGISTRATION_ERROR",
  DeregistrationError: "DEREGISTRATION_ERROR",
} as const;
export type InstanceState = (typeof InstanceState)[keyof typeof InstanceState] | (string & {});

export const instanceStateSchema: EnumSchema<InstanceState> = s.enumOf<InstanceState>(InstanceState);
