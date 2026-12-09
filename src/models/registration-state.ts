import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The registration state of the destination endpoint. Valid values include the following:
 * REGISTERED – The destination endpoint is registered and ready to use. REGISTERING – MediaConnect
 * is registering the destination endpoint. DEREGISTERING – MediaConnect is deregistering the
 * destination endpoint. REGISTRATION_FAILED – MediaConnect couldn't register the destination
 * endpoint.
 */
export const RegistrationState = {
  Registered: "REGISTERED",
  Registering: "REGISTERING",
  Deregistering: "DEREGISTERING",
  RegistrationFailed: "REGISTRATION_FAILED",
} as const;
export type RegistrationState = (typeof RegistrationState)[keyof typeof RegistrationState] | (string & {});

export const registrationStateSchema: EnumSchema<RegistrationState> =
  s.enumOf<RegistrationState>(RegistrationState);
