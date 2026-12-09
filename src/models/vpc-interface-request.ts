import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInterfaceTypeSchema, type NetworkInterfaceType } from "./network-interface-type.js";

export type VpcInterfaceRequest = {
  /** The name for the VPC interface. This name must be unique within the flow. */
  name: string;
  /** The type of network interface. */
  networkInterfaceType?: NetworkInterfaceType;
  /**
   * The Amazon Resource Name (ARN) of the role that you created when you set up MediaConnect as a
   * trusted service.
   */
  roleArn: string;
  /** A virtual firewall to control inbound and outbound traffic. */
  securityGroupIds: string[];
  /**
   * The subnet IDs that you want to use for your VPC interface. A range of IP addresses in your
   * VPC. When you create your VPC, you specify a range of IPv4 addresses for the VPC in the form of
   * a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16. This is the primary
   * CIDR block for your VPC. When you create a subnet for your VPC, you specify the CIDR block for
   * the subnet, which is a subset of the VPC CIDR block. The subnets that you use across all VPC
   * interfaces on the flow must be in the same Availability Zone as the flow.
   */
  subnetId: string;
  /** The key-value pairs that can be used to tag and organize the VPC network interface. */
  vpcInterfaceTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcInterfaceRequestSchema: Schema<VpcInterfaceRequest> = s.object<VpcInterfaceRequest>(
  {
    name: s.string(),
    networkInterfaceType: s.optional(s.lazy(() => networkInterfaceTypeSchema)),
    roleArn: s.string(),
    securityGroupIds: s.array(s.string()),
    subnetId: s.string(),
    vpcInterfaceTags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      networkInterfaceType: "NetworkInterfaceType",
      roleArn: "RoleArn",
      securityGroupIds: "SecurityGroupIds",
      subnetId: "SubnetId",
      vpcInterfaceTags: "VpcInterfaceTags",
    },
  },
  { additionalProperties: s.json() },
);
