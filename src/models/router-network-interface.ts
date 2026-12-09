import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInterfaceTypePublicSchema,
  type NetworkInterfaceTypePublic,
} from "./network-interface-type-public.js";
import {
  routerNetworkInterfaceConfigurationSchema,
  type RouterNetworkInterfaceConfiguration,
} from "./router-network-interface-configuration.js";
import { stateWithoutStandbySchema, type StateWithoutStandby } from "./state-without-standby.js";

export type RouterNetworkInterface = {
  /** The name of the router network interface. */
  name: string;
  /** The Amazon Resource Name (ARN) of the router network interface. */
  arn: string;
  /** The unique identifier of the router network interface. */
  id: string;
  /** The current state of the router network interface. */
  state: StateWithoutStandby;
  /** The type of the router network interface. */
  networkInterfaceType: NetworkInterfaceTypePublic;
  /** Exactly one member is set. */
  configuration: RouterNetworkInterfaceConfiguration;
  /** The number of router outputs associated with the network interface. */
  associatedOutputCount: number;
  /** The number of router inputs associated with the network interface. */
  associatedInputCount: number;
  /** The Amazon Web Services Region where the router network interface is located. */
  regionName: string;
  /** The timestamp when the router network interface was created. */
  createdAt: string;
  /** The timestamp when the router network interface was last updated. */
  updatedAt: string;
  /** Key-value pairs that can be used to tag and organize this router network interface. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerNetworkInterfaceSchema: Schema<RouterNetworkInterface> = s.object<RouterNetworkInterface>(
  {
    name: s.string(),
    arn: s.string(),
    id: s.string(),
    state: stateWithoutStandbySchema,
    networkInterfaceType: networkInterfaceTypePublicSchema,
    configuration: routerNetworkInterfaceConfigurationSchema,
    associatedOutputCount: s.int(),
    associatedInputCount: s.int(),
    regionName: s.string(),
    createdAt: s.string(),
    updatedAt: s.string(),
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      id: "Id",
      state: "State",
      networkInterfaceType: "NetworkInterfaceType",
      configuration: "Configuration",
      associatedOutputCount: "AssociatedOutputCount",
      associatedInputCount: "AssociatedInputCount",
      regionName: "RegionName",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
