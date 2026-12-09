import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol used by the standard router input. */
export const ProtocolAwsMediaConnectOperationsApi = {
  Rtp: "RTP",
  Rist: "RIST",
  SrtCaller: "SRT_CALLER",
  SrtListener: "SRT_LISTENER",
} as const;
export type ProtocolAwsMediaConnectOperationsApi =
  | (typeof ProtocolAwsMediaConnectOperationsApi)[keyof typeof ProtocolAwsMediaConnectOperationsApi]
  | (string & {});

export const protocolAwsMediaConnectOperationsApiSchema: EnumSchema<ProtocolAwsMediaConnectOperationsApi> =
  s.enumOf<ProtocolAwsMediaConnectOperationsApi>(ProtocolAwsMediaConnectOperationsApi);
