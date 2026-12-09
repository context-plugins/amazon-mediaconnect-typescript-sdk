import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionSchema, type Encryption } from "./encryption.js";
import { flowTransitEncryptionSchema, type FlowTransitEncryption } from "./flow-transit-encryption.js";
import {
  mediaStreamOutputConfigurationSchema,
  type MediaStreamOutputConfiguration,
} from "./media-stream-output-configuration.js";
import { outputStatusSchema, type OutputStatus } from "./output-status.js";
import { routerIntegrationStateSchema, type RouterIntegrationState } from "./router-integration-state.js";
import { transportSchema, type Transport } from "./transport.js";
import { vpcInterfaceAttachmentSchema, type VpcInterfaceAttachment } from "./vpc-interface-attachment.js";

export type Output = {
  /** Percentage from 0-100 of the data transfer cost to be billed to the subscriber. */
  dataTransferSubscriberFeePercent?: number;
  /** A description of the output. */
  description?: string;
  /** The address where you want to send the output. */
  destination?: string;
  encryption?: Encryption;
  /**
   * The ARN of the entitlement on the originator''s flow. This value is relevant only on entitled
   * flows.
   */
  entitlementArn?: string;
  /**
   * The IP address that the receiver requires in order to establish a connection with the flow. For
   * public networking, the ListenerAddress is represented by the elastic IP address of the flow.
   * For private networking, the ListenerAddress is represented by the elastic network interface IP
   * address of the VPC. This field applies only to outputs that use the Zixi pull or SRT listener
   * protocol.
   */
  listenerAddress?: string;
  /**
   * The input ARN of the MediaLive channel. This parameter is relevant only for outputs that were
   * added by creating a MediaLive input.
   */
  mediaLiveInputArn?: string;
  /** The configuration for each media stream that is associated with the output. */
  mediaStreamOutputConfigurations?: MediaStreamOutputConfiguration[];
  /** The name of the output. This value must be unique within the current flow. */
  name: string;
  /** The ARN of the output. */
  outputArn: string;
  /** The port to use when content is distributed to this output. */
  port?: number;
  transport?: Transport;
  vpcInterfaceAttachment?: VpcInterfaceAttachment;
  /** The ARN of the bridge added to this output. */
  bridgeArn?: string;
  /** The bridge output ports currently in use. */
  bridgePorts?: number[];
  /** An indication of whether the output is transmitting data or not. */
  outputStatus?: OutputStatus;
  /**
   * The IP address of the device that is currently receiving content from this output. For outputs
   * that use protocols where you specify the destination (such as SRT Caller or Zixi Push), this
   * value matches the configured destination address. For outputs that use listener protocols (such
   * as SRT Listener), this value shows the address of the connected receiver. Peer IP addresses
   * aren't available for entitlements, managed MediaLive outputs, NDI® sources and outputs, and
   * CDI/ST2110 outputs. The peer IP address might not be visible for flows that haven't been
   * started yet, or flows that were started bef
   */
  peerIpAddress?: string;
  /** Indicates if router integration is enabled or disabled on the flow output. */
  routerIntegrationState?: RouterIntegrationState;
  routerIntegrationTransitEncryption?: FlowTransitEncryption;
  /** The ARN of the router input that's connected to this flow output. */
  connectedRouterInputArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSchema: Schema<Output> = s.object<Output>(
  {
    dataTransferSubscriberFeePercent: s.optional(s.int()),
    description: s.optional(s.string()),
    destination: s.optional(s.string()),
    encryption: s.optional(s.lazy(() => encryptionSchema)),
    entitlementArn: s.optional(s.string()),
    listenerAddress: s.optional(s.string()),
    mediaLiveInputArn: s.optional(s.string()),
    mediaStreamOutputConfigurations: s.optional(s.array(s.lazy(() => mediaStreamOutputConfigurationSchema))),
    name: s.string(),
    outputArn: s.string(),
    port: s.optional(s.int()),
    transport: s.optional(s.lazy(() => transportSchema)),
    vpcInterfaceAttachment: s.optional(s.lazy(() => vpcInterfaceAttachmentSchema)),
    bridgeArn: s.optional(s.string()),
    bridgePorts: s.optional(s.array(s.int())),
    outputStatus: s.optional(s.lazy(() => outputStatusSchema)),
    peerIpAddress: s.optional(s.string()),
    routerIntegrationState: s.optional(s.lazy(() => routerIntegrationStateSchema)),
    routerIntegrationTransitEncryption: s.optional(s.lazy(() => flowTransitEncryptionSchema)),
    connectedRouterInputArn: s.optional(s.string()),
    _keysMap: {
      dataTransferSubscriberFeePercent: "DataTransferSubscriberFeePercent",
      description: "Description",
      destination: "Destination",
      encryption: "Encryption",
      entitlementArn: "EntitlementArn",
      listenerAddress: "ListenerAddress",
      mediaLiveInputArn: "MediaLiveInputArn",
      mediaStreamOutputConfigurations: "MediaStreamOutputConfigurations",
      name: "Name",
      outputArn: "OutputArn",
      port: "Port",
      transport: "Transport",
      vpcInterfaceAttachment: "VpcInterfaceAttachment",
      bridgeArn: "BridgeArn",
      bridgePorts: "BridgePorts",
      outputStatus: "OutputStatus",
      peerIpAddress: "PeerIpAddress",
      routerIntegrationState: "RouterIntegrationState",
      routerIntegrationTransitEncryption: "RouterIntegrationTransitEncryption",
      connectedRouterInputArn: "ConnectedRouterInputArn",
    },
  },
  { additionalProperties: s.json() },
);
