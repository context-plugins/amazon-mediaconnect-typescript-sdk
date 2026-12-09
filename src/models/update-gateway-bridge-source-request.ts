import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcInterfaceAttachmentSchema, type VpcInterfaceAttachment } from "./vpc-interface-attachment.js";

export type UpdateGatewayBridgeSourceRequest = {
  /** The ARN of the bridge feeding this flow. */
  bridgeArn?: string;
  vpcInterfaceAttachment?: VpcInterfaceAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayBridgeSourceRequestSchema: Schema<UpdateGatewayBridgeSourceRequest> =
  s.object<UpdateGatewayBridgeSourceRequest>(
    {
      bridgeArn: s.optional(s.string()),
      vpcInterfaceAttachment: s.optional(s.lazy(() => vpcInterfaceAttachmentSchema)),
      _keysMap: {
        bridgeArn: "BridgeArn",
        vpcInterfaceAttachment: "VpcInterfaceAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
