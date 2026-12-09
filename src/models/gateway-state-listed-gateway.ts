import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the gateway. */
export const GatewayStateListedGateway = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Error: "ERROR",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type GatewayStateListedGateway =
  | (typeof GatewayStateListedGateway)[keyof typeof GatewayStateListedGateway]
  | (string & {});

export const gatewayStateListedGatewaySchema: EnumSchema<GatewayStateListedGateway> =
  s.enumOf<GatewayStateListedGateway>(GatewayStateListedGateway);
