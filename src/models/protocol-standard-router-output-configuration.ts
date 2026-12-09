import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol used by the standard router output. */
export const ProtocolStandardRouterOutputConfiguration = {
  Rtp: "RTP",
  Rist: "RIST",
  SrtCaller: "SRT_CALLER",
  SrtListener: "SRT_LISTENER",
  RtmpPush: "RTMP_PUSH",
} as const;
export type ProtocolStandardRouterOutputConfiguration =
  | (typeof ProtocolStandardRouterOutputConfiguration)[keyof typeof ProtocolStandardRouterOutputConfiguration]
  | (string & {});

export const protocolStandardRouterOutputConfigurationSchema: EnumSchema<ProtocolStandardRouterOutputConfiguration> =
  s.enumOf<ProtocolStandardRouterOutputConfiguration>(ProtocolStandardRouterOutputConfiguration);
