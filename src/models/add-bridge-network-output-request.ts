import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolSchema, type Protocol } from "./protocol.js";

export type AddBridgeNetworkOutputRequest = {
  /** The network output IP Address. */
  ipAddress: string;
  /**
   * The network output name. This name is used to reference the output and must be unique among
   * outputs in this bridge.
   */
  name: string;
  /** The network output's gateway network name. */
  networkName: string;
  /** The network output port. */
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

export const addBridgeNetworkOutputRequestSchema: Schema<AddBridgeNetworkOutputRequest> =
  s.object<AddBridgeNetworkOutputRequest>(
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
