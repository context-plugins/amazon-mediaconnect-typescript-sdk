import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the gateway. */
export const GatewayState = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Error: "ERROR",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type GatewayState = (typeof GatewayState)[keyof typeof GatewayState] | (string & {});

export const gatewayStateSchema: EnumSchema<GatewayState> = s.enumOf<GatewayState>(GatewayState);
