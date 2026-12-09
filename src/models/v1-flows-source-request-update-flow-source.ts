import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowTransitEncryptionSchema, type FlowTransitEncryption } from "./flow-transit-encryption.js";
import {
  mediaStreamSourceConfigurationRequestSchema,
  type MediaStreamSourceConfigurationRequest,
} from "./media-stream-source-configuration-request.js";
import { ndiSourceSettingsSchema, type NdiSourceSettings } from "./ndi-source-settings.js";
import {
  protocolV1FlowsSourceRequestSchema,
  type ProtocolV1FlowsSourceRequest,
} from "./protocol-v1-flows-source-request.js";
import {
  routerIntegrationStateV1FlowsSourceRequestSchema,
  type RouterIntegrationStateV1FlowsSourceRequest,
} from "./router-integration-state-v1-flows-source-request.js";
import { updateEncryptionSchema, type UpdateEncryption } from "./update-encryption.js";
import {
  updateGatewayBridgeSourceRequestSchema,
  type UpdateGatewayBridgeSourceRequest,
} from "./update-gateway-bridge-source-request.js";

export type V1FlowsSourceRequestUpdateFlowSource = {
  decryption?: UpdateEncryption;
  /**
   * A description of the source. This description is not visible outside of the current Amazon Web
   * Services account.
   */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the entitlement that allows you to subscribe to the flow. The
   * entitlement is set by the content originator, and the ARN is generated as part of the
   * originator's flow.
   */
  entitlementArn?: string;
  /**
   * The port that the flow listens on for incoming content. If the protocol of the source is Zixi,
   * the port must be set to 2088.
   */
  ingestPort?: number;
  /** The maximum bitrate for RIST, RTP, and RTP-FEC streams. */
  maxBitrate?: number;
  /**
   * The maximum latency in milliseconds. This parameter applies only to RIST-based and Zixi-based
   * streams.
   */
  maxLatency?: number;
  /** The size of the buffer (in milliseconds) to use to sync incoming source data. */
  maxSyncBuffer?: number;
  /**
   * The media stream that is associated with the source, and the parameters for that association.
   */
  mediaStreamSourceConfigurations?: MediaStreamSourceConfigurationRequest[];
  /**
   * The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT
   * protocol, this value that you set on your MediaConnect source or output represents the minimal
   * potential latency of that connection. The latency of the stream is set to the highest number
   * between the sender’s minimum latency and the receiver’s minimum latency.
   */
  minLatency?: number;
  /**
   * The protocol that the source uses to deliver the content to MediaConnect. Elemental
   * MediaConnect no longer supports the Fujitsu QoS protocol. This reference is maintained for
   * legacy purposes only.
   */
  protocol?: ProtocolV1FlowsSourceRequest;
  /**
   * The port that the flow uses to send outbound requests to initiate connection with the sender.
   */
  senderControlPort?: number;
  /** The IP address that the flow communicates with to initiate connection with the sender. */
  senderIpAddress?: string;
  /** The source IP or domain name for SRT-caller protocol. */
  sourceListenerAddress?: string;
  /** Source port for SRT-caller protocol. */
  sourceListenerPort?: number;
  /**
   * The stream ID that you want to use for this transport. This parameter applies only to Zixi and
   * SRT caller-based streams.
   */
  streamId?: string;
  /** The name of the VPC interface that you want to send your output to. */
  vpcInterfaceName?: string;
  /**
   * The range of IP addresses that are allowed to contribute content to your source. Format the IP
   * addresses as a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.
   */
  whitelistCidr?: string;
  gatewayBridgeSource?: UpdateGatewayBridgeSourceRequest;
  ndiSourceSettings?: NdiSourceSettings;
  /** Indicates whether to enable or disable router integration for this flow source. */
  routerIntegrationState?: RouterIntegrationStateV1FlowsSourceRequest;
  routerIntegrationTransitDecryption?: FlowTransitEncryption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsSourceRequestUpdateFlowSourceSchema: Schema<V1FlowsSourceRequestUpdateFlowSource> =
  s.object<V1FlowsSourceRequestUpdateFlowSource>(
    {
      decryption: s.optional(s.lazy(() => updateEncryptionSchema)),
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
      protocol: s.optional(s.lazy(() => protocolV1FlowsSourceRequestSchema)),
      senderControlPort: s.optional(s.int()),
      senderIpAddress: s.optional(s.string()),
      sourceListenerAddress: s.optional(s.string()),
      sourceListenerPort: s.optional(s.int()),
      streamId: s.optional(s.string()),
      vpcInterfaceName: s.optional(s.string()),
      whitelistCidr: s.optional(s.string()),
      gatewayBridgeSource: s.optional(s.lazy(() => updateGatewayBridgeSourceRequestSchema)),
      ndiSourceSettings: s.optional(s.lazy(() => ndiSourceSettingsSchema)),
      routerIntegrationState: s.optional(s.lazy(() => routerIntegrationStateV1FlowsSourceRequestSchema)),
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
        routerIntegrationState: "RouterIntegrationState",
        routerIntegrationTransitDecryption: "RouterIntegrationTransitDecryption",
      },
    },
    { additionalProperties: s.json() },
  );
