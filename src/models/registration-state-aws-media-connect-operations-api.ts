import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The registration state of the source endpoint. Valid values include the following: REGISTERED –
 * The source endpoint is registered and ready to use. REGISTERING – MediaConnect is registering the
 * source endpoint. DEREGISTERING – MediaConnect is deregistering the source endpoint.
 * REGISTRATION_FAILED – MediaConnect couldn't register the source endpoint.
 */
export const RegistrationStateAwsMediaConnectOperationsApi = {
  Registered: "REGISTERED",
  Registering: "REGISTERING",
  Deregistering: "DEREGISTERING",
  RegistrationFailed: "REGISTRATION_FAILED",
} as const;
export type RegistrationStateAwsMediaConnectOperationsApi =
  | (typeof RegistrationStateAwsMediaConnectOperationsApi)[keyof typeof RegistrationStateAwsMediaConnectOperationsApi]
  | (string & {});

export const registrationStateAwsMediaConnectOperationsApiSchema: EnumSchema<RegistrationStateAwsMediaConnectOperationsApi> =
  s.enumOf<RegistrationStateAwsMediaConnectOperationsApi>(RegistrationStateAwsMediaConnectOperationsApi);
