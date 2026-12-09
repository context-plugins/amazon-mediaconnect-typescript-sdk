import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcInterfaceSchema, type VpcInterface } from "./vpc-interface.js";

export type AddFlowVpcInterfacesResponse = {
  /** The ARN of the flow that these VPC interfaces were added to. */
  flowArn?: string;
  /** The details of the newly added VPC interfaces. */
  vpcInterfaces?: VpcInterface[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addFlowVpcInterfacesResponseSchema: Schema<AddFlowVpcInterfacesResponse> =
  s.object<AddFlowVpcInterfacesResponse>(
    {
      flowArn: s.optional(s.string()),
      vpcInterfaces: s.optional(s.array(s.lazy(() => vpcInterfaceSchema))),
      _keysMap: {
        flowArn: "FlowArn",
        vpcInterfaces: "VpcInterfaces",
      },
    },
    { additionalProperties: s.json() },
  );
