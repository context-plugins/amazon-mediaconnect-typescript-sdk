import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationTransitEncryptionTypeSchema,
  type DestinationTransitEncryptionType,
} from "./destination-transit-encryption-type.js";
import {
  endpointEncryptionConfigurationSchema,
  type EndpointEncryptionConfiguration,
} from "./endpoint-encryption-configuration.js";
import {
  endpointLifecycleManagementSourceEndpointRouterOutputConfigurationSchema,
  type EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration,
} from "./endpoint-lifecycle-management-source-endpoint-router-output-configuration.js";

export type SourceEndpointRouterOutputConfiguration = {
  /**
   * The entity that manages the lifecycle of the associated source endpoint. Valid values include
   * the following: MANAGED – MediaConnect manages the lifecycle of the associated source endpoint.
   * UNMANAGED – You manage the lifecycle of the associated source endpoint.
   */
  endpointLifecycleManagement: EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration;
  /**
   * The type of transit encryption applied to the destination content that this router output
   * sends. Valid values include the following: SECRETS_MANAGER – The encryption key or passphrase
   * is stored in Secrets Manager. AUTOMATIC – MediaConnect determines the encryption key when the
   * endpoint connects.
   */
  destinationTransitEncryptionType?: DestinationTransitEncryptionType;
  /** Exactly one member is set. */
  destinationTransitEncryption: EndpointEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceEndpointRouterOutputConfigurationSchema: Schema<SourceEndpointRouterOutputConfiguration> =
  s.object<SourceEndpointRouterOutputConfiguration>(
    {
      endpointLifecycleManagement: endpointLifecycleManagementSourceEndpointRouterOutputConfigurationSchema,
      destinationTransitEncryptionType: s.optional(s.lazy(() => destinationTransitEncryptionTypeSchema)),
      destinationTransitEncryption: endpointEncryptionConfigurationSchema,
      _keysMap: {
        endpointLifecycleManagement: "EndpointLifecycleManagement",
        destinationTransitEncryptionType: "DestinationTransitEncryptionType",
        destinationTransitEncryption: "DestinationTransitEncryption",
      },
    },
    { additionalProperties: s.json() },
  );
