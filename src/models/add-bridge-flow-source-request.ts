import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcInterfaceAttachmentSchema, type VpcInterfaceAttachment } from "./vpc-interface-attachment.js";

export type AddBridgeFlowSourceRequest = {
  /** The Amazon Resource Number (ARN) of the flow to use as a source of this bridge. */
  flowArn: string;
  flowVpcInterfaceAttachment?: VpcInterfaceAttachment;
  /**
   * The name of the flow source. This name is used to reference the source and must be unique among
   * sources in this bridge.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addBridgeFlowSourceRequestSchema: Schema<AddBridgeFlowSourceRequest> =
  s.object<AddBridgeFlowSourceRequest>(
    {
      flowArn: s.string(),
      flowVpcInterfaceAttachment: s.optional(s.lazy(() => vpcInterfaceAttachmentSchema)),
      name: s.string(),
      _keysMap: {
        flowArn: "FlowArn",
        flowVpcInterfaceAttachment: "FlowVpcInterfaceAttachment",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
