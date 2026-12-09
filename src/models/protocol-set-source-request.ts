import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol that is used by the source. Elemental MediaConnect no longer supports the Fujitsu
 * QoS protocol. This reference is maintained for legacy purposes only.
 */
export const ProtocolSetSourceRequest = {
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
export type ProtocolSetSourceRequest =
  | (typeof ProtocolSetSourceRequest)[keyof typeof ProtocolSetSourceRequest]
  | (string & {});

export const protocolSetSourceRequestSchema: EnumSchema<ProtocolSetSourceRequest> =
  s.enumOf<ProtocolSetSourceRequest>(ProtocolSetSourceRequest);
