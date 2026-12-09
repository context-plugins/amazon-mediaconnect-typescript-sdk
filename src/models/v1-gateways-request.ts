import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayNetworkSchema, type GatewayNetwork } from "./gateway-network.js";

export type V1GatewaysRequest = {
  /**
   * The range of IP addresses that are allowed to contribute content or initiate output requests
   * for flows communicating with this gateway. These IP addresses should be in the form of a
   * Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.
   */
  egressCidrBlocks: string[];
  /** The name of the gateway. This name can not be modified after the gateway is created. */
  name: string;
  /** The list of networks that you want to add to the gateway. */
  networks: GatewayNetwork[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1GatewaysRequestSchema: Schema<V1GatewaysRequest> = s.object<V1GatewaysRequest>(
  {
    egressCidrBlocks: s.array(s.string()),
    name: s.string(),
    networks: s.array(s.lazy(() => gatewayNetworkSchema)),
    _keysMap: {
      egressCidrBlocks: "EgressCidrBlocks",
      name: "Name",
      networks: "Networks",
    },
  },
  { additionalProperties: s.json() },
);
