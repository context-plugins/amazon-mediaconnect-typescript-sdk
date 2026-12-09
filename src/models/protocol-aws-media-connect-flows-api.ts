import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol that is used by the source or output. Elemental MediaConnect no longer supports the
 * Fujitsu QoS protocol. This reference is maintained for legacy purposes only.
 */
export const ProtocolAwsMediaConnectFlowsApi = {
  ZixiPush: "zixi-push",
  RtpFec: "rtp-fec",
  Rtp: "rtp",
  ZixiPull: "zixi-pull",
  Rist: "rist",
  St2110Jpegxs: "st2110-jpegxs",
  Cdi: "cdi",
  SrtListener: "srt-listener",
  SrtCaller: "srt-caller",
  FujitsuQos: "fujitsu-qos",
  Udp: "udp",
  NdiSpeedHq: "ndi-speed-hq",
} as const;
export type ProtocolAwsMediaConnectFlowsApi =
  | (typeof ProtocolAwsMediaConnectFlowsApi)[keyof typeof ProtocolAwsMediaConnectFlowsApi]
  | (string & {});

export const protocolAwsMediaConnectFlowsApiSchema: EnumSchema<ProtocolAwsMediaConnectFlowsApi> =
  s.enumOf<ProtocolAwsMediaConnectFlowsApi>(ProtocolAwsMediaConnectFlowsApi);
