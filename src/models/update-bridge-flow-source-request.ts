import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcInterfaceAttachmentSchema, type VpcInterfaceAttachment } from "./vpc-interface-attachment.js";

export type UpdateBridgeFlowSourceRequest = {
  /**
   * The Amazon Resource Name (ARN) that identifies the MediaConnect resource from which to delete
   * tags.
   */
  flowArn?: string;
  flowVpcInterfaceAttachment?: VpcInterfaceAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBridgeFlowSourceRequestSchema: Schema<UpdateBridgeFlowSourceRequest> =
  s.object<UpdateBridgeFlowSourceRequest>(
    {
      flowArn: s.optional(s.string()),
      flowVpcInterfaceAttachment: s.optional(s.lazy(() => vpcInterfaceAttachmentSchema)),
      _keysMap: {
        flowArn: "FlowArn",
        flowVpcInterfaceAttachment: "FlowVpcInterfaceAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
