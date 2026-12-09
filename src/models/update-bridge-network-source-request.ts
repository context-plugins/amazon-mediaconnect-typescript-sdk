import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multicastSourceSettingsSchema, type MulticastSourceSettings } from "./multicast-source-settings.js";
import { protocolVariantLawsjtSchema, type ProtocolVariantLawsjt } from "./protocol-variant-lawsjt.js";

export type UpdateBridgeNetworkSourceRequest = {
  /** The network source multicast IP. */
  multicastIp?: string;
  multicastSourceSettings?: MulticastSourceSettings;
  /** The network source's gateway network name. */
  networkName?: string;
  /** The network source port. */
  port?: number;
  /**
   * The network source protocol. Elemental MediaConnect no longer supports the Fujitsu QoS
   * protocol. This reference is maintained for legacy purposes only.
   */
  protocol?: ProtocolVariantLawsjt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBridgeNetworkSourceRequestSchema: Schema<UpdateBridgeNetworkSourceRequest> =
  s.object<UpdateBridgeNetworkSourceRequest>(
    {
      multicastIp: s.optional(s.string()),
      multicastSourceSettings: s.optional(s.lazy(() => multicastSourceSettingsSchema)),
      networkName: s.optional(s.string()),
      port: s.optional(s.int()),
      protocol: s.optional(s.lazy(() => protocolVariantLawsjtSchema)),
      _keysMap: {
        multicastIp: "MulticastIp",
        multicastSourceSettings: "MulticastSourceSettings",
        networkName: "NetworkName",
        port: "Port",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
