import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ndiOutputTimecodeSourceSchema, type NdiOutputTimecodeSource } from "./ndi-output-timecode-source.js";
import { ndiSourceSettingsSchema, type NdiSourceSettings } from "./ndi-source-settings.js";
import { protocolTransportSchema, type ProtocolTransport } from "./protocol-transport.js";

export type TransportAwsMediaConnectOutputsApi = {
  /**
   * The range of IP addresses that should be allowed to initiate output requests to this flow.
   * These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for
   * example, 10.0.0.0/16
   */
  cidrAllowList?: string[];
  /** The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams. */
  maxBitrate?: number;
  /**
   * The maximum latency in milliseconds. This parameter applies only to RIST-based and Zixi-based
   * streams.
   */
  maxLatency?: number;
  /** The size of the buffer (in milliseconds) to use to sync incoming source data. */
  maxSyncBuffer?: number;
  /**
   * The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT
   * protocol, this value that you set on your MediaConnect source or output represents the minimal
   * potential latency of that connection. The latency of the stream is set to the highest number
   * between the sender’s minimum latency and the receiver’s minimum latency.
   */
  minLatency?: number;
  /**
   * The protocol that is used by the source or output. Elemental MediaConnect no longer supports
   * the Fujitsu QoS protocol. This reference is maintained for legacy purposes only.
   */
  protocol: ProtocolTransport;
  /** The remote ID for the Zixi-pull stream. */
  remoteId?: string;
  /**
   * The port that the flow uses to send outbound requests to initiate connection with the sender.
   */
  senderControlPort?: number;
  /** The IP address that the flow communicates with to initiate connection with the sender. */
  senderIpAddress?: string;
  /** The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams. */
  smoothingLatency?: number;
  /** Source IP or domain name for SRT-caller protocol. */
  sourceListenerAddress?: string;
  /** Source port for SRT-caller protocol. */
  sourceListenerPort?: number;
  /**
   * The stream ID that you want to use for this transport. This parameter applies only to Zixi and
   * SRT caller-based streams.
   */
  streamId?: string;
  /** A quality setting for the NDI Speed HQ encoder. */
  ndiSpeedHqQuality?: number;
  /**
   * A suffix for the name of the NDI® sender that the flow creates. If a custom name isn't
   * specified, MediaConnect uses the output name.
   */
  ndiProgramName?: string;
  ndiSourceSettings?: NdiSourceSettings;
  /**
   * The timecode source for NDI output frames. For NDI outputs, this field is always present and
   * defaults to EMBEDDED_TIMECODE. EMBEDDED_TIMECODE - Preserves timecodes from the input transport
   * stream. The timecodes must be embedded in the video stream as SEI timing messages. If no
   * embedded timecode is detected, MediaConnect uses the UTC system time instead. UTC_SYSTEM_TIME -
   * Generates timecodes based on the system clock time when each frame is sent.
   */
  ndiOutputTimecodeSource?: NdiOutputTimecodeSource;
  /**
   * The audio reference level of the NDI receiver, in decibels relative to full scale (dBFS).
   * Common values are -20 (NDI and SMPTE) and -18 (EBU). For NDI outputs, this field is always
   * present and defaults to -20.
   */
  ndiAudioReferenceLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transportAwsMediaConnectOutputsApiSchema: Schema<TransportAwsMediaConnectOutputsApi> =
  s.object<TransportAwsMediaConnectOutputsApi>(
    {
      cidrAllowList: s.optional(s.array(s.string())),
      maxBitrate: s.optional(s.int()),
      maxLatency: s.optional(s.int()),
      maxSyncBuffer: s.optional(s.int()),
      minLatency: s.optional(s.int()),
      protocol: protocolTransportSchema,
      remoteId: s.optional(s.string()),
      senderControlPort: s.optional(s.int()),
      senderIpAddress: s.optional(s.string()),
      smoothingLatency: s.optional(s.int()),
      sourceListenerAddress: s.optional(s.string()),
      sourceListenerPort: s.optional(s.int()),
      streamId: s.optional(s.string()),
      ndiSpeedHqQuality: s.optional(s.int()),
      ndiProgramName: s.optional(s.string()),
      ndiSourceSettings: s.optional(s.lazy(() => ndiSourceSettingsSchema)),
      ndiOutputTimecodeSource: s.optional(s.lazy(() => ndiOutputTimecodeSourceSchema)),
      ndiAudioReferenceLevel: s.optional(s.int()),
      _keysMap: {
        cidrAllowList: "CidrAllowList",
        maxBitrate: "MaxBitrate",
        maxLatency: "MaxLatency",
        maxSyncBuffer: "MaxSyncBuffer",
        minLatency: "MinLatency",
        protocol: "Protocol",
        remoteId: "RemoteId",
        senderControlPort: "SenderControlPort",
        senderIpAddress: "SenderIpAddress",
        smoothingLatency: "SmoothingLatency",
        sourceListenerAddress: "SourceListenerAddress",
        sourceListenerPort: "SourceListenerPort",
        streamId: "StreamId",
        ndiSpeedHqQuality: "NdiSpeedHqQuality",
        ndiProgramName: "NdiProgramName",
        ndiSourceSettings: "NdiSourceSettings",
        ndiOutputTimecodeSource: "NdiOutputTimecodeSource",
        ndiAudioReferenceLevel: "NdiAudioReferenceLevel",
      },
    },
    { additionalProperties: s.json() },
  );
