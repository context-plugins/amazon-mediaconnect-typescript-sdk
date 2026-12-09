import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the deleted router network interface, indicating where it is in the deletion
 * process.
 */
export const StateDeleteRouterNetworkInterfaceResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Error: "ERROR",
  Recovering: "RECOVERING",
} as const;
export type StateDeleteRouterNetworkInterfaceResponse =
  | (typeof StateDeleteRouterNetworkInterfaceResponse)[keyof typeof StateDeleteRouterNetworkInterfaceResponse]
  | (string & {});

export const stateDeleteRouterNetworkInterfaceResponseSchema: EnumSchema<StateDeleteRouterNetworkInterfaceResponse> =
  s.enumOf<StateDeleteRouterNetworkInterfaceResponse>(StateDeleteRouterNetworkInterfaceResponse);
