import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionSchema, type Encryption } from "./encryption.js";
import { flowTransitEncryptionSchema, type FlowTransitEncryption } from "./flow-transit-encryption.js";
import {
  mediaStreamSourceConfigurationRequestSchema,
  type MediaStreamSourceConfigurationRequest,
} from "./media-stream-source-configuration-request.js";
import { ndiSourceSettingsSchema, type NdiSourceSettings } from "./ndi-source-settings.js";
import {
  protocolSetSourceRequestSchema,
  type ProtocolSetSourceRequest,
} from "./protocol-set-source-request.js";
import {
  routerIntegrationStateSetSourceRequestSchema,
  type RouterIntegrationStateSetSourceRequest,
} from "./router-integration-state-set-source-request.js";
import {
  setGatewayBridgeSourceRequestSchema,
  type SetGatewayBridgeSourceRequest,
} from "./set-gateway-bridge-source-request.js";

export type SetSourceRequest = {
  decryption?: Encryption;
  /**
   * A description for the source. This value is not used or seen outside of the current
   * MediaConnect account.
   */
  description?: string;
  /**
   * The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by
   * the flow originator, and the ARN is generated as part of the originator's flow.
   */
  entitlementArn?: string;
  /** The port that the flow will be listening on for incoming content. */
  ingestPort?: number;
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
   * The media streams that are associated with the source, and the parameters for those
   * associations.
   */
  mediaStreamSourceConfigurations?: MediaStreamSourceConfigurationRequest[];
  /**
   * The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT
   * protocol, this value that you set on your MediaConnect source or output represents the minimal
   * potential latency of that connection. The latency of the stream is set to the highest number
   * between the sender’s minimum latency and the receiver’s minimum latency.
   */
  minLatency?: number;
  /** The name of the source. */
  name?: string;
  /**
   * The protocol that is used by the source. Elemental MediaConnect no longer supports the Fujitsu
   * QoS protocol. This reference is maintained for legacy purposes only.
   */
  protocol?: ProtocolSetSourceRequest;
  /**
   * The port that the flow uses to send outbound requests to initiate connection with the sender.
   */
  senderControlPort?: number;
  /** The IP address that the flow communicates with to initiate connection with the sender. */
  senderIpAddress?: string;
  /** Source IP or domain name for SRT-caller protocol. */
  sourceListenerAddress?: string;
  /** Source port for SRT-caller protocol. */
  sourceListenerPort?: number;
  /**
   * The stream ID that you want to use for this transport. This parameter applies only to Zixi and
   * SRT caller-based streams.
   */
  streamId?: string;
  /** The name of the VPC interface to use for this source. */
  vpcInterfaceName?: string;
  /**
   * The range of IP addresses that should be allowed to contribute content to your source. These IP
   * addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example,
   * 10.0.0.0/16.
   */
  whitelistCidr?: string;
  gatewayBridgeSource?: SetGatewayBridgeSourceRequest;
  ndiSourceSettings?: NdiSourceSettings;
  /** The key-value pairs that can be used to tag and organize the source. */
  sourceTags?: Record<string, string>;
  /** Indicates whether to enable or disable router integration when setting a flow source. */
  routerIntegrationState?: RouterIntegrationStateSetSourceRequest;
  routerIntegrationTransitDecryption?: FlowTransitEncryption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setSourceRequestSchema: Schema<SetSourceRequest> = s.object<SetSourceRequest>(
  {
    decryption: s.optional(s.lazy(() => encryptionSchema)),
    description: s.optional(s.string()),
    entitlementArn: s.optional(s.string()),
    ingestPort: s.optional(s.int()),
    maxBitrate: s.optional(s.int()),
    maxLatency: s.optional(s.int()),
    maxSyncBuffer: s.optional(s.int()),
    mediaStreamSourceConfigurations: s.optional(
      s.array(s.lazy(() => mediaStreamSourceConfigurationRequestSchema)),
    ),
    minLatency: s.optional(s.int()),
    name: s.optional(s.string()),
    protocol: s.optional(s.lazy(() => protocolSetSourceRequestSchema)),
    senderControlPort: s.optional(s.int()),
    senderIpAddress: s.optional(s.string()),
    sourceListenerAddress: s.optional(s.string()),
    sourceListenerPort: s.optional(s.int()),
    streamId: s.optional(s.string()),
    vpcInterfaceName: s.optional(s.string()),
    whitelistCidr: s.optional(s.string()),
    gatewayBridgeSource: s.optional(s.lazy(() => setGatewayBridgeSourceRequestSchema)),
    ndiSourceSettings: s.optional(s.lazy(() => ndiSourceSettingsSchema)),
    sourceTags: s.optional(s.record(s.string(), s.string())),
    routerIntegrationState: s.optional(s.lazy(() => routerIntegrationStateSetSourceRequestSchema)),
    routerIntegrationTransitDecryption: s.optional(s.lazy(() => flowTransitEncryptionSchema)),
    _keysMap: {
      decryption: "Decryption",
      description: "Description",
      entitlementArn: "EntitlementArn",
      ingestPort: "IngestPort",
      maxBitrate: "MaxBitrate",
      maxLatency: "MaxLatency",
      maxSyncBuffer: "MaxSyncBuffer",
      mediaStreamSourceConfigurations: "MediaStreamSourceConfigurations",
      minLatency: "MinLatency",
      name: "Name",
      protocol: "Protocol",
      senderControlPort: "SenderControlPort",
      senderIpAddress: "SenderIpAddress",
      sourceListenerAddress: "SourceListenerAddress",
      sourceListenerPort: "SourceListenerPort",
      streamId: "StreamId",
      vpcInterfaceName: "VpcInterfaceName",
      whitelistCidr: "WhitelistCidr",
      gatewayBridgeSource: "GatewayBridgeSource",
      ndiSourceSettings: "NdiSourceSettings",
      sourceTags: "SourceTags",
      routerIntegrationState: "RouterIntegrationState",
      routerIntegrationTransitDecryption: "RouterIntegrationTransitDecryption",
    },
  },
  { additionalProperties: s.json() },
);
