import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionStateAwsMediaConnectOperationsApiSchema,
  type ConnectionStateAwsMediaConnectOperationsApi,
} from "./connection-state-aws-media-connect-operations-api.js";
import {
  encryptionTypeSecretsmanagerSchema,
  type EncryptionTypeSecretsmanager,
} from "./encryption-type-secretsmanager.js";
import {
  endpointEncryptionConfigurationSchema,
  type EndpointEncryptionConfiguration,
} from "./endpoint-encryption-configuration.js";
import {
  lifecycleManagementAwsMediaConnectOperationsApiSchema,
  type LifecycleManagementAwsMediaConnectOperationsApi,
} from "./lifecycle-management-aws-media-connect-operations-api.js";
import {
  registrationStateAwsMediaConnectOperationsApiSchema,
  type RegistrationStateAwsMediaConnectOperationsApi,
} from "./registration-state-aws-media-connect-operations-api.js";
import { resourceShareDetailsSchema, type ResourceShareDetails } from "./resource-share-details.js";
import {
  resourceShareOwnershipAwsMediaConnectOperationsApiSchema,
  type ResourceShareOwnershipAwsMediaConnectOperationsApi,
} from "./resource-share-ownership-aws-media-connect-operations-api.js";
import {
  sourceEndpointAssociatedResourceDetailsSchema,
  type SourceEndpointAssociatedResourceDetails,
} from "./source-endpoint-associated-resource-details.js";
import {
  sourceEndpointConfigurationSchema,
  type SourceEndpointConfiguration,
} from "./source-endpoint-configuration.js";
import {
  sourceEndpointConnectionDetailsSchema,
  type SourceEndpointConnectionDetails,
} from "./source-endpoint-connection-details.js";
import { sourceEndpointMessageSchema, type SourceEndpointMessage } from "./source-endpoint-message.js";
import {
  sourceTypeAwsMediaConnectOperationsApiSchema,
  type SourceTypeAwsMediaConnectOperationsApi,
} from "./source-type-aws-media-connect-operations-api.js";

export type SourceEndpoint = {
  /** The name of the source endpoint. */
  name: string;
  /** The Amazon Resource Name (ARN) of the source endpoint. */
  arn: string;
  /** The unique identifier of the source endpoint. */
  id: string;
  /** The description of the source endpoint. */
  description: string;
  /** The name of the Amazon Web Services Region in which the source endpoint is located. */
  regionName: string;
  /** The Availability Zone in which the source endpoint is located. */
  availabilityZone?: string;
  /** The ID of the Availability Zone in which the source endpoint is located. */
  availabilityZoneId?: string;
  /** The date and time when the source endpoint was created. */
  createdAt: string;
  /** The date and time when the source endpoint was last updated. */
  updatedAt: string;
  /** The entity that manages the lifecycle of the source endpoint. */
  lifecycleManagement: LifecycleManagementAwsMediaConnectOperationsApi;
  /** The status messages for the source endpoint. */
  messages: SourceEndpointMessage[];
  /**
   * The type of the source endpoint. Valid values include the following: STANDARD – A source
   * endpoint that represents an external source over a standard protocol, such as RTP, RIST, or
   * SRT. ROUTER_OUTPUT – A source endpoint that represents a router output.
   */
  sourceType: SourceTypeAwsMediaConnectOperationsApi;
  /** Exactly one member is set. */
  configuration: SourceEndpointConfiguration;
  /**
   * Indicates whether this account owns the source endpoint or consumes it from another account
   * through RAM.
   */
  resourceShareOwnership: ResourceShareOwnershipAwsMediaConnectOperationsApi;
  /** Exactly one member is set. */
  resourceShareDetails: ResourceShareDetails;
  /**
   * The registration state of the source endpoint. Valid values include the following: REGISTERED –
   * The source endpoint is registered and ready to use. REGISTERING – MediaConnect is registering
   * the source endpoint. DEREGISTERING – MediaConnect is deregistering the source endpoint.
   * REGISTRATION_FAILED – MediaConnect couldn't register the source endpoint.
   */
  registrationState: RegistrationStateAwsMediaConnectOperationsApi;
  /**
   * The connection state of the source endpoint. Valid values include the following: CONNECTED –
   * The source endpoint is connected to a destination endpoint. DISCONNECTED – The source endpoint
   * isn't connected to a destination endpoint. CONNECTING – The source endpoint is connecting to a
   * destination endpoint. DISCONNECTING – The source endpoint is disconnecting from a destination
   * endpoint.
   */
  connectionState: ConnectionStateAwsMediaConnectOperationsApi;
  /** Exactly one member is set. */
  connectionDetails?: SourceEndpointConnectionDetails;
  /**
   * The Amazon Resource Names (ARNs) of the destination endpoints that are connected to the source
   * endpoint.
   */
  connectedDestinations: string[];
  /** The type of encryption used for the source endpoint connection. */
  encryptionType?: EncryptionTypeSecretsmanager;
  /** Exactly one member is set. */
  encryptionConfiguration?: EndpointEncryptionConfiguration;
  /** Exactly one member is set. */
  associatedResourceDetails: SourceEndpointAssociatedResourceDetails;
  /** The tags associated with the source endpoint. Each tag is a key-value pair. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceEndpointSchema: Schema<SourceEndpoint> = s.object<SourceEndpoint>(
  {
    name: s.string(),
    arn: s.string(),
    id: s.string(),
    description: s.string(),
    regionName: s.string(),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    createdAt: s.string(),
    updatedAt: s.string(),
    lifecycleManagement: lifecycleManagementAwsMediaConnectOperationsApiSchema,
    messages: s.array(s.lazy(() => sourceEndpointMessageSchema)),
    sourceType: sourceTypeAwsMediaConnectOperationsApiSchema,
    configuration: sourceEndpointConfigurationSchema,
    resourceShareOwnership: resourceShareOwnershipAwsMediaConnectOperationsApiSchema,
    resourceShareDetails: resourceShareDetailsSchema,
    registrationState: registrationStateAwsMediaConnectOperationsApiSchema,
    connectionState: connectionStateAwsMediaConnectOperationsApiSchema,
    connectionDetails: s.optional(s.lazy(() => sourceEndpointConnectionDetailsSchema)),
    connectedDestinations: s.array(s.string()),
    encryptionType: s.optional(s.lazy(() => encryptionTypeSecretsmanagerSchema)),
    encryptionConfiguration: s.optional(s.lazy(() => endpointEncryptionConfigurationSchema)),
    associatedResourceDetails: sourceEndpointAssociatedResourceDetailsSchema,
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      id: "Id",
      description: "Description",
      regionName: "RegionName",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      lifecycleManagement: "LifecycleManagement",
      messages: "Messages",
      sourceType: "SourceType",
      configuration: "Configuration",
      resourceShareOwnership: "ResourceShareOwnership",
      resourceShareDetails: "ResourceShareDetails",
      registrationState: "RegistrationState",
      connectionState: "ConnectionState",
      connectionDetails: "ConnectionDetails",
      connectedDestinations: "ConnectedDestinations",
      encryptionType: "EncryptionType",
      encryptionConfiguration: "EncryptionConfiguration",
      associatedResourceDetails: "AssociatedResourceDetails",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
