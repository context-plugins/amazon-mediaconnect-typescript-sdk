import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionKeyTypeSchema, type EncryptionKeyType } from "./encryption-key-type.js";
import {
  flowTransitEncryptionKeyConfigurationSchema,
  type FlowTransitEncryptionKeyConfiguration,
} from "./flow-transit-encryption-key-configuration.js";

export type FlowTransitEncryption = {
  /** The type of encryption key to use for flow transit encryption. */
  encryptionKeyType?: EncryptionKeyType;
  /** Exactly one member is set. */
  encryptionKeyConfiguration: FlowTransitEncryptionKeyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTransitEncryptionSchema: Schema<FlowTransitEncryption> = s.object<FlowTransitEncryption>(
  {
    encryptionKeyType: s.optional(s.lazy(() => encryptionKeyTypeSchema)),
    encryptionKeyConfiguration: flowTransitEncryptionKeyConfigurationSchema,
    _keysMap: {
      encryptionKeyType: "EncryptionKeyType",
      encryptionKeyConfiguration: "EncryptionKeyConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
