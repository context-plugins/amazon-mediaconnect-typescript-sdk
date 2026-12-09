import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encodingConfigSchema, type EncodingConfig } from "./encoding-config.js";
import { entitlementSchema, type Entitlement } from "./entitlement.js";
import {
  failoverConfigAwsMediaConnectFlowsApiSchema,
  type FailoverConfigAwsMediaConnectFlowsApi,
} from "./failover-config-aws-media-connect-flows-api.js";
import { flowSizeSchema, type FlowSize } from "./flow-size.js";
import { maintenanceSchema, type Maintenance } from "./maintenance.js";
import { mediaStreamSchema, type MediaStream } from "./media-stream.js";
import { monitoringConfigSchema, type MonitoringConfig } from "./monitoring-config.js";
import { ndiConfigSchema, type NdiConfig } from "./ndi-config.js";
import { outputSchema, type Output } from "./output.js";
import { sourceSchema, type Source } from "./source.js";
import { statusSchema, type Status } from "./status.js";
import { vpcInterfaceSchema, type VpcInterface } from "./vpc-interface.js";

export type Flow = {
  /**
   * The Availability Zone that you want to create the flow in. These options are limited to the
   * Availability Zones within the current Amazon Web Services Region.
   */
  availabilityZone: string;
  /**
   * A description of the flow. This value is not used or seen outside of the current MediaConnect
   * account.
   */
  description?: string;
  /** The IP address from which video will be sent to output destinations. */
  egressIp?: string;
  /** The entitlements in this flow. */
  entitlements: Entitlement[];
  /** The Amazon Resource Name (ARN) of the flow. */
  flowArn: string;
  /**
   * The media streams that are associated with the flow. After you associate a media stream with a
   * source, you can also associate it with outputs on the flow.
   */
  mediaStreams?: MediaStream[];
  /** The name of the flow. */
  name: string;
  /** The outputs in this flow. */
  outputs: Output[];
  source: Source;
  sourceFailoverConfig?: FailoverConfigAwsMediaConnectFlowsApi;
  /** The settings for the sources that are assigned to the flow. */
  sources?: Source[];
  /** The current status of the flow. */
  status: Status;
  /** The VPC Interfaces for this flow. */
  vpcInterfaces?: VpcInterface[];
  maintenance?: Maintenance;
  sourceMonitoringConfig?: MonitoringConfig;
  /** Determines the processing capacity and feature set of the flow. */
  flowSize?: FlowSize;
  ndiConfig?: NdiConfig;
  encodingConfig?: EncodingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowSchema: Schema<Flow> = s.object<Flow>(
  {
    availabilityZone: s.string(),
    description: s.optional(s.string()),
    egressIp: s.optional(s.string()),
    entitlements: s.array(s.lazy(() => entitlementSchema)),
    flowArn: s.string(),
    mediaStreams: s.optional(s.array(s.lazy(() => mediaStreamSchema))),
    name: s.string(),
    outputs: s.array(s.lazy(() => outputSchema)),
    source: sourceSchema,
    sourceFailoverConfig: s.optional(s.lazy(() => failoverConfigAwsMediaConnectFlowsApiSchema)),
    sources: s.optional(s.array(s.lazy(() => sourceSchema))),
    status: statusSchema,
    vpcInterfaces: s.optional(s.array(s.lazy(() => vpcInterfaceSchema))),
    maintenance: s.optional(s.lazy(() => maintenanceSchema)),
    sourceMonitoringConfig: s.optional(s.lazy(() => monitoringConfigSchema)),
    flowSize: s.optional(s.lazy(() => flowSizeSchema)),
    ndiConfig: s.optional(s.lazy(() => ndiConfigSchema)),
    encodingConfig: s.optional(s.lazy(() => encodingConfigSchema)),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      description: "Description",
      egressIp: "EgressIp",
      entitlements: "Entitlements",
      flowArn: "FlowArn",
      mediaStreams: "MediaStreams",
      name: "Name",
      outputs: "Outputs",
      source: "Source",
      sourceFailoverConfig: "SourceFailoverConfig",
      sources: "Sources",
      status: "Status",
      vpcInterfaces: "VpcInterfaces",
      maintenance: "Maintenance",
      sourceMonitoringConfig: "SourceMonitoringConfig",
      flowSize: "FlowSize",
      ndiConfig: "NdiConfig",
      encodingConfig: "EncodingConfig",
    },
  },
  { additionalProperties: s.json() },
);
