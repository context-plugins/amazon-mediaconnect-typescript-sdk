import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The network source protocol. Elemental MediaConnect no longer supports the Fujitsu QoS protocol.
 * This reference is maintained for legacy purposes only.
 */
export const ProtocolVariantLawsjt = {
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
export type ProtocolVariantLawsjt =
  | (typeof ProtocolVariantLawsjt)[keyof typeof ProtocolVariantLawsjt]
  | (string & {});

export const protocolVariantLawsjtSchema: EnumSchema<ProtocolVariantLawsjt> =
  s.enumOf<ProtocolVariantLawsjt>(ProtocolVariantLawsjt);
