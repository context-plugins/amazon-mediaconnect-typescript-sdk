import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowTransitEncryptionSchema, type FlowTransitEncryption } from "./flow-transit-encryption.js";
import {
  mediaStreamOutputConfigurationRequestSchema,
  type MediaStreamOutputConfigurationRequest,
} from "./media-stream-output-configuration-request.js";
import {
  ndiOutputTimecodeSourceV1FlowsOutputsRequestSchema,
  type NdiOutputTimecodeSourceV1FlowsOutputsRequest,
} from "./ndi-output-timecode-source-v1-flows-outputs-request.js";
import {
  outputStatusV1FlowsOutputsRequestSchema,
  type OutputStatusV1FlowsOutputsRequest,
} from "./output-status-v1-flows-outputs-request.js";
import { protocolVariantJazrpbSchema, type ProtocolVariantJazrpb } from "./protocol-variant-jazrpb.js";
import {
  routerIntegrationStateV1FlowsOutputsRequestSchema,
  type RouterIntegrationStateV1FlowsOutputsRequest,
} from "./router-integration-state-v1-flows-outputs-request.js";
import { updateEncryptionSchema, type UpdateEncryption } from "./update-encryption.js";
import { vpcInterfaceAttachmentSchema, type VpcInterfaceAttachment } from "./vpc-interface-attachment.js";

export type V1FlowsOutputsRequestUpdateFlowOutput = {
  /**
   * The range of IP addresses that should be allowed to initiate output requests to this flow.
   * These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for
   * example, 10.0.0.0/16.
   */
  cidrAllowList?: string[];
  /**
   * A description of the output. This description appears only on the MediaConnect console and will
   * not be seen by the end user.
   */
  description?: string;
  /** The IP address where you want to send the output. */
  destination?: string;
  encryption?: UpdateEncryption;
  /**
   * The maximum latency in milliseconds. This parameter applies only to RIST-based and Zixi-based
   * streams.
   */
  maxLatency?: number;
  /**
   * The media streams that are associated with the output, and the parameters for those
   * associations.
   */
  mediaStreamOutputConfigurations?: MediaStreamOutputConfigurationRequest[];
  /**
   * The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT
   * protocol, this value that you set on your MediaConnect source or output represents the minimal
   * potential latency of that connection. The latency of the stream is set to the highest number
   * between the sender’s minimum latency and the receiver’s minimum latency.
   */
  minLatency?: number;
  /** The port to use when content is distributed to this output. */
  port?: number;
  /**
   * The protocol to use for the output. Elemental MediaConnect no longer supports the Fujitsu QoS
   * protocol. This reference is maintained for legacy purposes only.
   */
  protocol?: ProtocolVariantJazrpb;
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
  /**
   * The stream ID that you want to use for this transport. This parameter applies only to Zixi and
   * SRT caller-based streams.
   */
  streamId?: string;
  vpcInterfaceAttachment?: VpcInterfaceAttachment;
  /**
   * An indication of whether the output should transmit data or not. If you don't specify the
   * outputStatus field in your request, MediaConnect leaves the value unchanged.
   */
  outputStatus?: OutputStatusV1FlowsOutputsRequest;
  /**
   * A suffix for the name of the NDI® sender that the flow creates. If a custom name isn't
   * specified, MediaConnect uses the output name.
   */
  ndiProgramName?: string;
  /** A quality setting for the NDI Speed HQ encoder. */
  ndiSpeedHqQuality?: number;
  /** Indicates whether to enable or disable router integration for this flow output. */
  routerIntegrationState?: RouterIntegrationStateV1FlowsOutputsRequest;
  routerIntegrationTransitEncryption?: FlowTransitEncryption;
  /**
   * Controls how MediaConnect generates timecodes for NDI output frames. If you don't specify this
   * field, MediaConnect leaves the value unchanged. EMBEDDED_TIMECODE - Preserves timecodes from
   * the input transport stream. The timecodes must be embedded in the video stream as SEI timing
   * messages. If no embedded timecode is detected, MediaConnect uses the UTC system time instead.
   * UTC_SYSTEM_TIME - Generates timecodes based on the system clock time when each frame is sent.
   */
  ndiOutputTimecodeSource?: NdiOutputTimecodeSourceV1FlowsOutputsRequest;
  /**
   * The audio reference level of the NDI receiver, in decibels relative to full scale (dBFS).
   * Common values are -20 (NDI and SMPTE) and -18 (EBU). If you don't specify this field,
   * MediaConnect leaves the value unchanged.
   */
  ndiAudioReferenceLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsOutputsRequestUpdateFlowOutputSchema: Schema<V1FlowsOutputsRequestUpdateFlowOutput> =
  s.object<V1FlowsOutputsRequestUpdateFlowOutput>(
    {
      cidrAllowList: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      destination: s.optional(s.string()),
      encryption: s.optional(s.lazy(() => updateEncryptionSchema)),
      maxLatency: s.optional(s.int()),
      mediaStreamOutputConfigurations: s.optional(
        s.array(s.lazy(() => mediaStreamOutputConfigurationRequestSchema)),
      ),
      minLatency: s.optional(s.int()),
      port: s.optional(s.int()),
      protocol: s.optional(s.lazy(() => protocolVariantJazrpbSchema)),
      remoteId: s.optional(s.string()),
      senderControlPort: s.optional(s.int()),
      senderIpAddress: s.optional(s.string()),
      smoothingLatency: s.optional(s.int()),
      streamId: s.optional(s.string()),
      vpcInterfaceAttachment: s.optional(s.lazy(() => vpcInterfaceAttachmentSchema)),
      outputStatus: s.optional(s.lazy(() => outputStatusV1FlowsOutputsRequestSchema)),
      ndiProgramName: s.optional(s.string()),
      ndiSpeedHqQuality: s.optional(s.int()),
      routerIntegrationState: s.optional(s.lazy(() => routerIntegrationStateV1FlowsOutputsRequestSchema)),
      routerIntegrationTransitEncryption: s.optional(s.lazy(() => flowTransitEncryptionSchema)),
      ndiOutputTimecodeSource: s.optional(s.lazy(() => ndiOutputTimecodeSourceV1FlowsOutputsRequestSchema)),
      ndiAudioReferenceLevel: s.optional(s.int()),
      _keysMap: {
        cidrAllowList: "CidrAllowList",
        description: "Description",
        destination: "Destination",
        encryption: "Encryption",
        maxLatency: "MaxLatency",
        mediaStreamOutputConfigurations: "MediaStreamOutputConfigurations",
        minLatency: "MinLatency",
        port: "Port",
        protocol: "Protocol",
        remoteId: "RemoteId",
        senderControlPort: "SenderControlPort",
        senderIpAddress: "SenderIpAddress",
        smoothingLatency: "SmoothingLatency",
        streamId: "StreamId",
        vpcInterfaceAttachment: "VpcInterfaceAttachment",
        outputStatus: "OutputStatus",
        ndiProgramName: "NdiProgramName",
        ndiSpeedHqQuality: "NdiSpeedHqQuality",
        routerIntegrationState: "RouterIntegrationState",
        routerIntegrationTransitEncryption: "RouterIntegrationTransitEncryption",
        ndiOutputTimecodeSource: "NdiOutputTimecodeSource",
        ndiAudioReferenceLevel: "NdiAudioReferenceLevel",
      },
    },
    { additionalProperties: s.json() },
  );
