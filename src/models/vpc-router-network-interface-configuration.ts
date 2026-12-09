import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcRouterNetworkInterfaceConfiguration = {
  /**
   * The IDs of the security groups to associate with the router network interface within the VPC.
   */
  securityGroupIds: string[];
  /** The ID of the subnet within the VPC to associate the router network interface with. */
  subnetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcRouterNetworkInterfaceConfigurationSchema: Schema<VpcRouterNetworkInterfaceConfiguration> =
  s.object<VpcRouterNetworkInterfaceConfiguration>(
    {
      securityGroupIds: s.array(s.string()),
      subnetId: s.string(),
      _keysMap: {
        securityGroupIds: "SecurityGroupIds",
        subnetId: "SubnetId",
      },
    },
    { additionalProperties: s.json() },
  );
