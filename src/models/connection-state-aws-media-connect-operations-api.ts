import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The connection state of the source endpoint. Valid values include the following: CONNECTED – The
 * source endpoint is connected to a destination endpoint. DISCONNECTED – The source endpoint isn't
 * connected to a destination endpoint. CONNECTING – The source endpoint is connecting to a
 * destination endpoint. DISCONNECTING – The source endpoint is disconnecting from a destination
 * endpoint.
 */
export const ConnectionStateAwsMediaConnectOperationsApi = {
  Connected: "CONNECTED",
  Disconnected: "DISCONNECTED",
  Connecting: "CONNECTING",
  Disconnecting: "DISCONNECTING",
} as const;
export type ConnectionStateAwsMediaConnectOperationsApi =
  | (typeof ConnectionStateAwsMediaConnectOperationsApi)[keyof typeof ConnectionStateAwsMediaConnectOperationsApi]
  | (string & {});

export const connectionStateAwsMediaConnectOperationsApiSchema: EnumSchema<ConnectionStateAwsMediaConnectOperationsApi> =
  s.enumOf<ConnectionStateAwsMediaConnectOperationsApi>(ConnectionStateAwsMediaConnectOperationsApi);
