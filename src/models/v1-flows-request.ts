import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addMaintenanceSchema, type AddMaintenance } from "./add-maintenance.js";
import { addMediaStreamRequestSchema, type AddMediaStreamRequest } from "./add-media-stream-request.js";
import { addOutputRequestSchema, type AddOutputRequest } from "./add-output-request.js";
import { encodingConfigSchema, type EncodingConfig } from "./encoding-config.js";
import {
  failoverConfigAwsMediaConnectFlowsApiSchema,
  type FailoverConfigAwsMediaConnectFlowsApi,
} from "./failover-config-aws-media-connect-flows-api.js";
import { flowSizeV1FlowsRequestSchema, type FlowSizeV1FlowsRequest } from "./flow-size-v1-flows-request.js";
import { grantEntitlementRequestSchema, type GrantEntitlementRequest } from "./grant-entitlement-request.js";
import { monitoringConfigSchema, type MonitoringConfig } from "./monitoring-config.js";
import { ndiConfigSchema, type NdiConfig } from "./ndi-config.js";
import { setSourceRequestSchema, type SetSourceRequest } from "./set-source-request.js";
import { vpcInterfaceRequestSchema, type VpcInterfaceRequest } from "./vpc-interface-request.js";

export type V1FlowsRequest = {
  /**
   * The Availability Zone that you want to create the flow in. These options are limited to the
   * Availability Zones within the current Amazon Web Services Region.
   */
  availabilityZone?: string;
  /** The entitlements that you want to grant on a flow. */
  entitlements?: GrantEntitlementRequest[];
  /**
   * The media streams that you want to add to the flow. You can associate these media streams with
   * sources and outputs on the flow.
   */
  mediaStreams?: AddMediaStreamRequest[];
  /** The name of the flow. */
  name: string;
  /** The outputs that you want to add to this flow. */
  outputs?: AddOutputRequest[];
  source?: SetSourceRequest;
  sourceFailoverConfig?: FailoverConfigAwsMediaConnectFlowsApi;
  /** The sources that are assigned to the flow. */
  sources?: SetSourceRequest[];
  /** The VPC interfaces you want on the flow. */
  vpcInterfaces?: VpcInterfaceRequest[];
  maintenance?: AddMaintenance;
  sourceMonitoringConfig?: MonitoringConfig;
  /**
   * Determines the processing capacity and feature set of the flow. Set this optional parameter to
   * LARGE if you want to enable NDI sources or outputs on the flow.
   */
  flowSize?: FlowSizeV1FlowsRequest;
  ndiConfig?: NdiConfig;
  encodingConfig?: EncodingConfig;
  /** The key-value pairs that can be used to tag and organize the flow. */
  flowTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsRequestSchema: Schema<V1FlowsRequest> = s.object<V1FlowsRequest>(
  {
    availabilityZone: s.optional(s.string()),
    entitlements: s.optional(s.array(s.lazy(() => grantEntitlementRequestSchema))),
    mediaStreams: s.optional(s.array(s.lazy(() => addMediaStreamRequestSchema))),
    name: s.string(),
    outputs: s.optional(s.array(s.lazy(() => addOutputRequestSchema))),
    source: s.optional(s.lazy(() => setSourceRequestSchema)),
    sourceFailoverConfig: s.optional(s.lazy(() => failoverConfigAwsMediaConnectFlowsApiSchema)),
    sources: s.optional(s.array(s.lazy(() => setSourceRequestSchema))),
    vpcInterfaces: s.optional(s.array(s.lazy(() => vpcInterfaceRequestSchema))),
    maintenance: s.optional(s.lazy(() => addMaintenanceSchema)),
    sourceMonitoringConfig: s.optional(s.lazy(() => monitoringConfigSchema)),
    flowSize: s.optional(s.lazy(() => flowSizeV1FlowsRequestSchema)),
    ndiConfig: s.optional(s.lazy(() => ndiConfigSchema)),
    encodingConfig: s.optional(s.lazy(() => encodingConfigSchema)),
    flowTags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      entitlements: "Entitlements",
      mediaStreams: "MediaStreams",
      name: "Name",
      outputs: "Outputs",
      source: "Source",
      sourceFailoverConfig: "SourceFailoverConfig",
      sources: "Sources",
      vpcInterfaces: "VpcInterfaces",
      maintenance: "Maintenance",
      sourceMonitoringConfig: "SourceMonitoringConfig",
      flowSize: "FlowSize",
      ndiConfig: "NdiConfig",
      encodingConfig: "EncodingConfig",
      flowTags: "FlowTags",
    },
  },
  { additionalProperties: s.json() },
);
