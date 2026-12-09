import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol used by the destination endpoint. Valid values include the following: RTP –
 * Real-time Transport Protocol. RIST – Reliable Internet Stream Transport. SRT_CALLER – Secure
 * Reliable Transport (SRT) in caller mode. SRT_LISTENER – Secure Reliable Transport (SRT) in
 * listener mode.
 */
export const ProtocolAwsMediaConnectDestinationendpointApi = {
  Rtp: "RTP",
  Rist: "RIST",
  SrtCaller: "SRT_CALLER",
  SrtListener: "SRT_LISTENER",
} as const;
export type ProtocolAwsMediaConnectDestinationendpointApi =
  | (typeof ProtocolAwsMediaConnectDestinationendpointApi)[keyof typeof ProtocolAwsMediaConnectDestinationendpointApi]
  | (string & {});

export const protocolAwsMediaConnectDestinationendpointApiSchema: EnumSchema<ProtocolAwsMediaConnectDestinationendpointApi> =
  s.enumOf<ProtocolAwsMediaConnectDestinationendpointApi>(ProtocolAwsMediaConnectDestinationendpointApi);
