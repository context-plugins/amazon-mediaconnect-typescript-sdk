import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcInterfaceAttachment = {
  /** The name of the VPC interface to use for this resource. */
  vpcInterfaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcInterfaceAttachmentSchema: Schema<VpcInterfaceAttachment> = s.object<VpcInterfaceAttachment>(
  {
    vpcInterfaceName: s.optional(s.string()),
    _keysMap: {
      vpcInterfaceName: "VpcInterfaceName",
    },
  },
  { additionalProperties: s.json() },
);
