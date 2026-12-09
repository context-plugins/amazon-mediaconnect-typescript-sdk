import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol used by the source endpoint. Valid values include the following: RTP – Real-time
 * Transport Protocol. RIST – Reliable Internet Stream Transport. SRT_CALLER – Secure Reliable
 * Transport (SRT) in caller mode. SRT_LISTENER – Secure Reliable Transport (SRT) in listener mode.
 */
export const ProtocolStandardSourceEndpointConfiguration = {
  Rtp: "RTP",
  Rist: "RIST",
  SrtCaller: "SRT_CALLER",
  SrtListener: "SRT_LISTENER",
} as const;
export type ProtocolStandardSourceEndpointConfiguration =
  | (typeof ProtocolStandardSourceEndpointConfiguration)[keyof typeof ProtocolStandardSourceEndpointConfiguration]
  | (string & {});

export const protocolStandardSourceEndpointConfigurationSchema: EnumSchema<ProtocolStandardSourceEndpointConfiguration> =
  s.enumOf<ProtocolStandardSourceEndpointConfiguration>(ProtocolStandardSourceEndpointConfiguration);
