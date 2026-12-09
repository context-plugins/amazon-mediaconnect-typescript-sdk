import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayNetwork = {
  /**
   * A unique IP address range to use for this network. These IP addresses should be in the form of
   * a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.
   */
  cidrBlock: string;
  /**
   * The name of the network. This name is used to reference the network and must be unique among
   * networks in this gateway.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayNetworkSchema: Schema<GatewayNetwork> = s.object<GatewayNetwork>(
  {
    cidrBlock: s.string(),
    name: s.string(),
    _keysMap: {
      cidrBlock: "CidrBlock",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
