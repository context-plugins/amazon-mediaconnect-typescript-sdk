import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcInterfaceAttachmentSchema, type VpcInterfaceAttachment } from "./vpc-interface-attachment.js";

export type BridgeFlowSource = {
  /** The ARN of the cloud flow used as a source of this bridge. */
  flowArn: string;
  flowVpcInterfaceAttachment?: VpcInterfaceAttachment;
  /** The name of the flow source. */
  name: string;
  /** The Amazon Resource Number (ARN) of the output. */
  outputArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bridgeFlowSourceSchema: Schema<BridgeFlowSource> = s.object<BridgeFlowSource>(
  {
    flowArn: s.string(),
    flowVpcInterfaceAttachment: s.optional(s.lazy(() => vpcInterfaceAttachmentSchema)),
    name: s.string(),
    outputArn: s.optional(s.string()),
    _keysMap: {
      flowArn: "FlowArn",
      flowVpcInterfaceAttachment: "FlowVpcInterfaceAttachment",
      name: "Name",
      outputArn: "OutputArn",
    },
  },
  { additionalProperties: s.json() },
);
