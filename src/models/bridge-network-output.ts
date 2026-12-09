import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolSchema, type Protocol } from "./protocol.js";

export type BridgeNetworkOutput = {
  /** The network output IP address. */
  ipAddress: string;
  /** The network output name. */
  name: string;
  /** The network output's gateway network name. */
  networkName: string;
  /** The network output's port. */
  port: number;
  /**
   * The network output protocol. Elemental MediaConnect no longer supports the Fujitsu QoS
   * protocol. This reference is maintained for legacy purposes only.
   */
  protocol: Protocol;
  /** The network output TTL. */
  ttl: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bridgeNetworkOutputSchema: Schema<BridgeNetworkOutput> = s.object<BridgeNetworkOutput>(
  {
    ipAddress: s.string(),
    name: s.string(),
    networkName: s.string(),
    port: s.int(),
    protocol: protocolSchema,
    ttl: s.int(),
    _keysMap: {
      ipAddress: "IpAddress",
      name: "Name",
      networkName: "NetworkName",
      port: "Port",
      protocol: "Protocol",
      ttl: "Ttl",
    },
  },
  { additionalProperties: s.json() },
);
