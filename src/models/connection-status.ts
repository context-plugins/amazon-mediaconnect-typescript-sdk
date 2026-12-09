import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The connection state of the instance. */
export const ConnectionStatus = {
  Connected: "CONNECTED",
  Disconnected: "DISCONNECTED",
} as const;
export type ConnectionStatus = (typeof ConnectionStatus)[keyof typeof ConnectionStatus] | (string & {});

export const connectionStatusSchema: EnumSchema<ConnectionStatus> =
  s.enumOf<ConnectionStatus>(ConnectionStatus);
