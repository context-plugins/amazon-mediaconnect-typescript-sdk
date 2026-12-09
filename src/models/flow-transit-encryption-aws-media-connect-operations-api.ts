import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionKeyTypeFlowTransitEncryptionSchema,
  type EncryptionKeyTypeFlowTransitEncryption,
} from "./encryption-key-type-flow-transit-encryption.js";
import {
  flowTransitEncryptionKeyConfigurationSchema,
  type FlowTransitEncryptionKeyConfiguration,
} from "./flow-transit-encryption-key-configuration.js";

export type FlowTransitEncryptionAwsMediaConnectOperationsApi = {
  /** The type of encryption key to use for flow transit encryption. */
  encryptionKeyType?: EncryptionKeyTypeFlowTransitEncryption;
  /** Exactly one member is set. */
  encryptionKeyConfiguration: FlowTransitEncryptionKeyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTransitEncryptionAwsMediaConnectOperationsApiSchema: Schema<FlowTransitEncryptionAwsMediaConnectOperationsApi> =
  s.object<FlowTransitEncryptionAwsMediaConnectOperationsApi>(
    {
      encryptionKeyType: s.optional(s.lazy(() => encryptionKeyTypeFlowTransitEncryptionSchema)),
      encryptionKeyConfiguration: flowTransitEncryptionKeyConfigurationSchema,
      _keysMap: {
        encryptionKeyType: "EncryptionKeyType",
        encryptionKeyConfiguration: "EncryptionKeyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
