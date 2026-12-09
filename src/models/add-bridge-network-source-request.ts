import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multicastSourceSettingsSchema, type MulticastSourceSettings } from "./multicast-source-settings.js";
import { protocolVariantLawsjtSchema, type ProtocolVariantLawsjt } from "./protocol-variant-lawsjt.js";

export type AddBridgeNetworkSourceRequest = {
  /** The network source multicast IP. */
  multicastIp: string;
  multicastSourceSettings?: MulticastSourceSettings;
  /**
   * The name of the network source. This name is used to reference the source and must be unique
   * among sources in this bridge.
   */
  name: string;
  /** The network source's gateway network name. */
  networkName: string;
  /** The network source port. */
  port: number;
  /**
   * The network source protocol. Elemental MediaConnect no longer supports the Fujitsu QoS
   * protocol. This reference is maintained for legacy purposes only.
   */
  protocol: ProtocolVariantLawsjt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addBridgeNetworkSourceRequestSchema: Schema<AddBridgeNetworkSourceRequest> =
  s.object<AddBridgeNetworkSourceRequest>(
    {
      multicastIp: s.string(),
      multicastSourceSettings: s.optional(s.lazy(() => multicastSourceSettingsSchema)),
      name: s.string(),
      networkName: s.string(),
      port: s.int(),
      protocol: protocolVariantLawsjtSchema,
      _keysMap: {
        multicastIp: "MulticastIp",
        multicastSourceSettings: "MulticastSourceSettings",
        name: "Name",
        networkName: "NetworkName",
        port: "Port",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
