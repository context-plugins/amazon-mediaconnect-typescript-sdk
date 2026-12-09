import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcInterfaceRequestSchema, type VpcInterfaceRequest } from "./vpc-interface-request.js";

export type V1FlowsVpcInterfacesRequest = {
  /** A list of VPC interfaces that you want to add to the flow. */
  vpcInterfaces: VpcInterfaceRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsVpcInterfacesRequestSchema: Schema<V1FlowsVpcInterfacesRequest> =
  s.object<V1FlowsVpcInterfacesRequest>(
    {
      vpcInterfaces: s.array(s.lazy(() => vpcInterfaceRequestSchema)),
      _keysMap: {
        vpcInterfaces: "VpcInterfaces",
      },
    },
    { additionalProperties: s.json() },
  );
