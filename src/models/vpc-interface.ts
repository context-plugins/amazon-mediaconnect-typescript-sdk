import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInterfaceTypeSchema, type NetworkInterfaceType } from "./network-interface-type.js";

export type VpcInterface = {
  /** Immutable and has to be a unique against other VpcInterfaces in this Flow. */
  name: string;
  /** IDs of the network interfaces created in customer's account by MediaConnect. */
  networkInterfaceIds: string[];
  /** The type of network interface. */
  networkInterfaceType: NetworkInterfaceType;
  /** A role Arn MediaConnect can assume to create ENIs in your account. */
  roleArn: string;
  /** Security Group IDs to be used on ENI. */
  securityGroupIds: string[];
  /** Subnet must be in the AZ of the Flow. */
  subnetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcInterfaceSchema: Schema<VpcInterface> = s.object<VpcInterface>(
  {
    name: s.string(),
    networkInterfaceIds: s.array(s.string()),
    networkInterfaceType: networkInterfaceTypeSchema,
    roleArn: s.string(),
    securityGroupIds: s.array(s.string()),
    subnetId: s.string(),
    _keysMap: {
      name: "Name",
      networkInterfaceIds: "NetworkInterfaceIds",
      networkInterfaceType: "NetworkInterfaceType",
      roleArn: "RoleArn",
      securityGroupIds: "SecurityGroupIds",
      subnetId: "SubnetId",
    },
  },
  { additionalProperties: s.json() },
);
