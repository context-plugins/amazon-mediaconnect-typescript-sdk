import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionSchema, type Encryption } from "./encryption.js";
import { flowTransitEncryptionSchema, type FlowTransitEncryption } from "./flow-transit-encryption.js";
import { gatewayBridgeSourceSchema, type GatewayBridgeSource } from "./gateway-bridge-source.js";
import {
  mediaStreamSourceConfigurationSchema,
  type MediaStreamSourceConfiguration,
} from "./media-stream-source-configuration.js";
import {
  routerIntegrationStateSourceSchema,
  type RouterIntegrationStateSource,
} from "./router-integration-state-source.js";
import {
  transportAwsMediaConnectOutputsApiSchema,
  type TransportAwsMediaConnectOutputsApi,
} from "./transport-aws-media-connect-outputs-api.js";

export type SourceAwsMediaConnectSourcesApi = {
  /** Percentage from 0-100 of the data transfer cost to be billed to the subscriber. */
  dataTransferSubscriberFeePercent?: number;
  decryption?: Encryption;
  /**
   * A description for the source. This value is not used or seen outside of the current
   * MediaConnect account.
   */
  description?: string;
  /**
   * The ARN of the entitlement that allows you to subscribe to content that comes from another
   * Amazon Web Services account. The entitlement is set by the content originator and the ARN is
   * generated as part of the originator's flow.
   */
  entitlementArn?: string;
  /** The IP address that the flow will be listening on for incoming content. */
  ingestIp?: string;
  /** The port that the flow will be listening on for incoming content. */
  ingestPort?: number;
  /**
   * The media streams that are associated with the source, and the parameters for those
   * associations.
   */
  mediaStreamSourceConfigurations?: MediaStreamSourceConfiguration[];
  /** The name of the source. */
  name: string;
  /**
   * The port that the flow uses to send outbound requests to initiate connection with the sender.
   */
  senderControlPort?: number;
  /** The IP address that the flow communicates with to initiate connection with the sender. */
  senderIpAddress?: string;
  /** The ARN of the source. */
  sourceArn: string;
  transport?: TransportAwsMediaConnectOutputsApi;
  /** The name of the VPC interface that is used for this source. */
  vpcInterfaceName?: string;
  /**
   * The range of IP addresses that should be allowed to contribute content to your source. These IP
   * addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example,
   * 10.0.0.0/16.
   */
  whitelistCidr?: string;
  gatewayBridgeSource?: GatewayBridgeSource;
  /**
   * The IP address of the device that is currently sending content to this source. For sources that
   * use protocols where you specify the origin (such as SRT Caller), this value matches the
   * configured origin address. For sources that use listener protocols (such as SRT Listener or
   * RTP), this value shows the address of the connected sender. Peer IP addresses aren't available
   * for entitlements and CDI/ST2110 sources. The peer IP address might not be visible for flows
   * that haven't been started yet, or flows that were started before May 2025. In these cases,
   * restart your flow to see the peer IP address.
   */
  peerIpAddress?: string;
  /** Indicates if router integration is enabled or disabled on the flow source. */
  routerIntegrationState?: RouterIntegrationStateSource;
  routerIntegrationTransitDecryption?: FlowTransitEncryption;
  /** The ARN of the router output that's currently connected to this source. */
  connectedRouterOutputArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceAwsMediaConnectSourcesApiSchema: Schema<SourceAwsMediaConnectSourcesApi> =
  s.object<SourceAwsMediaConnectSourcesApi>(
    {
      dataTransferSubscriberFeePercent: s.optional(s.int()),
      decryption: s.optional(s.lazy(() => encryptionSchema)),
      description: s.optional(s.string()),
      entitlementArn: s.optional(s.string()),
      ingestIp: s.optional(s.string()),
      ingestPort: s.optional(s.int()),
      mediaStreamSourceConfigurations: s.optional(
        s.array(s.lazy(() => mediaStreamSourceConfigurationSchema)),
      ),
      name: s.string(),
      senderControlPort: s.optional(s.int()),
      senderIpAddress: s.optional(s.string()),
      sourceArn: s.string(),
      transport: s.optional(s.lazy(() => transportAwsMediaConnectOutputsApiSchema)),
      vpcInterfaceName: s.optional(s.string()),
      whitelistCidr: s.optional(s.string()),
      gatewayBridgeSource: s.optional(s.lazy(() => gatewayBridgeSourceSchema)),
      peerIpAddress: s.optional(s.string()),
      routerIntegrationState: s.optional(s.lazy(() => routerIntegrationStateSourceSchema)),
      routerIntegrationTransitDecryption: s.optional(s.lazy(() => flowTransitEncryptionSchema)),
      connectedRouterOutputArn: s.optional(s.string()),
      _keysMap: {
        dataTransferSubscriberFeePercent: "DataTransferSubscriberFeePercent",
        decryption: "Decryption",
        description: "Description",
        entitlementArn: "EntitlementArn",
        ingestIp: "IngestIp",
        ingestPort: "IngestPort",
        mediaStreamSourceConfigurations: "MediaStreamSourceConfigurations",
        name: "Name",
        senderControlPort: "SenderControlPort",
        senderIpAddress: "SenderIpAddress",
        sourceArn: "SourceArn",
        transport: "Transport",
        vpcInterfaceName: "VpcInterfaceName",
        whitelistCidr: "WhitelistCidr",
        gatewayBridgeSource: "GatewayBridgeSource",
        peerIpAddress: "PeerIpAddress",
        routerIntegrationState: "RouterIntegrationState",
        routerIntegrationTransitDecryption: "RouterIntegrationTransitDecryption",
        connectedRouterOutputArn: "ConnectedRouterOutputArn",
      },
    },
    { additionalProperties: s.json() },
  );
