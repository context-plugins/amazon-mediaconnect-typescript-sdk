import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateDeleteRouterNetworkInterfaceResponseSchema,
  type StateDeleteRouterNetworkInterfaceResponse,
} from "./state-delete-router-network-interface-response.js";

export type DeleteRouterNetworkInterfaceResponse = {
  /** The ARN of the deleted router network interface. */
  arn: string;
  /** The name of the deleted router network interface. */
  name: string;
  /**
   * The current state of the deleted router network interface, indicating where it is in the
   * deletion process.
   */
  state: StateDeleteRouterNetworkInterfaceResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRouterNetworkInterfaceResponseSchema: Schema<DeleteRouterNetworkInterfaceResponse> =
  s.object<DeleteRouterNetworkInterfaceResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateDeleteRouterNetworkInterfaceResponseSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
