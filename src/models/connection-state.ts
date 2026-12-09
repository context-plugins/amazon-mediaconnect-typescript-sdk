import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The connection state of the destination endpoint. Valid values include the following: CONNECTED –
 * The destination endpoint is connected to a source endpoint. DISCONNECTED – The destination
 * endpoint isn't connected to a source endpoint. CONNECTING – The destination endpoint is
 * connecting to a source endpoint. DISCONNECTING – The destination endpoint is disconnecting from a
 * source endpoint.
 */
export const ConnectionState = {
  Connected: "CONNECTED",
  Disconnected: "DISCONNECTED",
  Connecting: "CONNECTING",
  Disconnecting: "DISCONNECTING",
} as const;
export type ConnectionState = (typeof ConnectionState)[keyof typeof ConnectionState] | (string & {});

export const connectionStateSchema: EnumSchema<ConnectionState> = s.enumOf<ConnectionState>(ConnectionState);
