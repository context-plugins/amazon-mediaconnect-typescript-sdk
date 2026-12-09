import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encodingConfigSchema, type EncodingConfig } from "./encoding-config.js";
import { flowSizeSchema, type FlowSize } from "./flow-size.js";
import { monitoringConfigSchema, type MonitoringConfig } from "./monitoring-config.js";
import { ndiConfigSchema, type NdiConfig } from "./ndi-config.js";
import {
  updateFailoverConfigAwsMediaConnectFlowsApiSchema,
  type UpdateFailoverConfigAwsMediaConnectFlowsApi,
} from "./update-failover-config-aws-media-connect-flows-api.js";
import { updateMaintenanceSchema, type UpdateMaintenance } from "./update-maintenance.js";

export type V1FlowsRequestUpdateFlow = {
  sourceFailoverConfig?: UpdateFailoverConfigAwsMediaConnectFlowsApi;
  maintenance?: UpdateMaintenance;
  sourceMonitoringConfig?: MonitoringConfig;
  ndiConfig?: NdiConfig;
  /** Determines the processing capacity and feature set of the flow. */
  flowSize?: FlowSize;
  encodingConfig?: EncodingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsRequestUpdateFlowSchema: Schema<V1FlowsRequestUpdateFlow> =
  s.object<V1FlowsRequestUpdateFlow>(
    {
      sourceFailoverConfig: s.optional(s.lazy(() => updateFailoverConfigAwsMediaConnectFlowsApiSchema)),
      maintenance: s.optional(s.lazy(() => updateMaintenanceSchema)),
      sourceMonitoringConfig: s.optional(s.lazy(() => monitoringConfigSchema)),
      ndiConfig: s.optional(s.lazy(() => ndiConfigSchema)),
      flowSize: s.optional(s.lazy(() => flowSizeSchema)),
      encodingConfig: s.optional(s.lazy(() => encodingConfigSchema)),
      _keysMap: {
        sourceFailoverConfig: "SourceFailoverConfig",
        maintenance: "Maintenance",
        sourceMonitoringConfig: "SourceMonitoringConfig",
        ndiConfig: "NdiConfig",
        flowSize: "FlowSize",
        encodingConfig: "EncodingConfig",
      },
    },
    { additionalProperties: s.json() },
  );
