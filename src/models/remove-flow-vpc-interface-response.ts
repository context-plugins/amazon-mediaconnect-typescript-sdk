import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveFlowVpcInterfaceResponse = {
  /** The ARN of the flow that is associated with the VPC interface you removed. */
  flowArn?: string;
  /**
   * IDs of network interfaces associated with the removed VPC interface that MediaConnect was
   * unable to remove.
   */
  nonDeletedNetworkInterfaceIds?: string[];
  /** The name of the VPC interface that was removed. */
  vpcInterfaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeFlowVpcInterfaceResponseSchema: Schema<RemoveFlowVpcInterfaceResponse> =
  s.object<RemoveFlowVpcInterfaceResponse>(
    {
      flowArn: s.optional(s.string()),
      nonDeletedNetworkInterfaceIds: s.optional(s.array(s.string())),
      vpcInterfaceName: s.optional(s.string()),
      _keysMap: {
        flowArn: "FlowArn",
        nonDeletedNetworkInterfaceIds: "NonDeletedNetworkInterfaceIds",
        vpcInterfaceName: "VpcInterfaceName",
      },
    },
    { additionalProperties: s.json() },
  );
