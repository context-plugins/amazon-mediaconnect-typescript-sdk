import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol that the source uses to deliver the content to MediaConnect. Elemental MediaConnect
 * no longer supports the Fujitsu QoS protocol. This reference is maintained for legacy purposes
 * only.
 */
export const ProtocolV1FlowsSourceRequest = {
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
export type ProtocolV1FlowsSourceRequest =
  | (typeof ProtocolV1FlowsSourceRequest)[keyof typeof ProtocolV1FlowsSourceRequest]
  | (string & {});

export const protocolV1FlowsSourceRequestSchema: EnumSchema<ProtocolV1FlowsSourceRequest> =
  s.enumOf<ProtocolV1FlowsSourceRequest>(ProtocolV1FlowsSourceRequest);
