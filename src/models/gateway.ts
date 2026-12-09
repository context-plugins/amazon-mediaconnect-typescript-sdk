import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayNetworkSchema, type GatewayNetwork } from "./gateway-network.js";
import { gatewayStateSchema, type GatewayState } from "./gateway-state.js";
import { messageDetailSchema, type MessageDetail } from "./message-detail.js";

export type Gateway = {
  /**
   * The range of IP addresses that contribute content or initiate output requests for flows
   * communicating with this gateway. These IP addresses should be in the form of a Classless
   * Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.
   */
  egressCidrBlocks: string[];
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn: string;
  /** Messages with information about the gateway. */
  gatewayMessages?: MessageDetail[];
  /** The current status of the gateway. */
  gatewayState?: GatewayState;
  /** The name of the gateway. This name can not be modified after the gateway is created. */
  name: string;
  /** The list of networks in the gateway. */
  networks: GatewayNetwork[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaySchema: Schema<Gateway> = s.object<Gateway>(
  {
    egressCidrBlocks: s.array(s.string()),
    gatewayArn: s.string(),
    gatewayMessages: s.optional(s.array(s.lazy(() => messageDetailSchema))),
    gatewayState: s.optional(s.lazy(() => gatewayStateSchema)),
    name: s.string(),
    networks: s.array(s.lazy(() => gatewayNetworkSchema)),
    _keysMap: {
      egressCidrBlocks: "EgressCidrBlocks",
      gatewayArn: "GatewayArn",
      gatewayMessages: "GatewayMessages",
      gatewayState: "GatewayState",
      name: "Name",
      networks: "Networks",
    },
  },
  { additionalProperties: s.json() },
);
