import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { algorithmSchema, type Algorithm } from "./algorithm.js";
import { keyTypeSchema, type KeyType } from "./key-type.js";

export type UpdateEncryption = {
  /** The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256). */
  algorithm?: Algorithm;
  /**
   * A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for
   * encrypting content. This parameter is not valid for static key encryption.
   */
  constantInitializationVector?: string;
  /**
   * The value of one of the devices that you configured with your digital rights management (DRM)
   * platform key provider. This parameter is required for SPEKE encryption and is not valid for
   * static key encryption.
   */
  deviceId?: string;
  /**
   * The type of key that is used for the encryption. If no keyType is provided, the service will
   * use the default setting (static-key).
   */
  keyType?: KeyType;
  /**
   * The Amazon Web Services Region that the API Gateway proxy endpoint was created in. This
   * parameter is required for SPEKE encryption and is not valid for static key encryption.
   */
  region?: string;
  /**
   * An identifier for the content. The service sends this value to the key server to identify the
   * current endpoint. The resource ID is also known as the content ID. This parameter is required
   * for SPEKE encryption and is not valid for static key encryption.
   */
  resourceId?: string;
  /**
   * The ARN of the role that you created during setup (when you set up MediaConnect as a trusted
   * entity).
   */
  roleArn?: string;
  /**
   * The ARN of the secret that you created in Secrets Manager to store the encryption key. This
   * parameter is required for static key encryption and is not valid for SPEKE encryption.
   */
  secretArn?: string;
  /**
   * The URL from the API Gateway proxy that you set up to talk to your key server. This parameter
   * is required for SPEKE encryption and is not valid for static key encryption.
   */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEncryptionSchema: Schema<UpdateEncryption> = s.object<UpdateEncryption>(
  {
    algorithm: s.optional(s.lazy(() => algorithmSchema)),
    constantInitializationVector: s.optional(s.string()),
    deviceId: s.optional(s.string()),
    keyType: s.optional(s.lazy(() => keyTypeSchema)),
    region: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    secretArn: s.optional(s.string()),
    url: s.optional(s.string()),
    _keysMap: {
      algorithm: "Algorithm",
      constantInitializationVector: "ConstantInitializationVector",
      deviceId: "DeviceId",
      keyType: "KeyType",
      region: "Region",
      resourceId: "ResourceId",
      roleArn: "RoleArn",
      secretArn: "SecretArn",
      url: "Url",
    },
  },
  { additionalProperties: s.json() },
);
