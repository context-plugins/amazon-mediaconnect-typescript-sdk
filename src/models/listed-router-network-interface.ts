import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInterfaceTypePublicSchema,
  type NetworkInterfaceTypePublic,
} from "./network-interface-type-public.js";
import { stateWithoutStandbySchema, type StateWithoutStandby } from "./state-without-standby.js";

export type ListedRouterNetworkInterface = {
  /** The name of the router network interface. */
  name: string;
  /** The Amazon Resource Name (ARN) of the router network interface. */
  arn: string;
  /** The unique identifier of the router network interface. */
  id: string;
  /** The type of the router network interface. */
  networkInterfaceType: NetworkInterfaceTypePublic;
  /** The number of router outputs associated with the network interface. */
  associatedOutputCount: number;
  /** The number of router inputs associated with the network interface. */
  associatedInputCount: number;
  /** The current state of the router network interface. */
  state: StateWithoutStandby;
  /** The Amazon Web Services Region where the router network interface is located. */
  regionName: string;
  /** The timestamp when the network interface was created. */
  createdAt: string;
  /** The timestamp when the router network interface was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listedRouterNetworkInterfaceSchema: Schema<ListedRouterNetworkInterface> =
  s.object<ListedRouterNetworkInterface>(
    {
      name: s.string(),
      arn: s.string(),
      id: s.string(),
      networkInterfaceType: networkInterfaceTypePublicSchema,
      associatedOutputCount: s.int(),
      associatedInputCount: s.int(),
      state: stateWithoutStandbySchema,
      regionName: s.string(),
      createdAt: s.string(),
      updatedAt: s.string(),
      _keysMap: {
        name: "Name",
        arn: "Arn",
        id: "Id",
        networkInterfaceType: "NetworkInterfaceType",
        associatedOutputCount: "AssociatedOutputCount",
        associatedInputCount: "AssociatedInputCount",
        state: "State",
        regionName: "RegionName",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
