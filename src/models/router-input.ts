import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputTypeSchema, type InputType } from "./input-type.js";
import {
  maintenanceConfigurationSchema,
  type MaintenanceConfiguration,
} from "./maintenance-configuration.js";
import { maintenanceScheduleTypeSchema, type MaintenanceScheduleType } from "./maintenance-schedule-type.js";
import { maintenanceScheduleSchema, type MaintenanceSchedule } from "./maintenance-schedule.js";
import { maintenanceTypeSchema, type MaintenanceType } from "./maintenance-type.js";
import {
  routerContentQualityAnalysisConfigurationSchema,
  type RouterContentQualityAnalysisConfiguration,
} from "./router-content-quality-analysis-configuration.js";
import {
  routerInputConfigurationSchema,
  type RouterInputConfiguration,
} from "./router-input-configuration.js";
import { routerInputMessageSchema, type RouterInputMessage } from "./router-input-message.js";
import {
  routerInputStreamDetailsSchema,
  type RouterInputStreamDetails,
} from "./router-input-stream-details.js";
import {
  routerInputTransitEncryptionSchema,
  type RouterInputTransitEncryption,
} from "./router-input-transit-encryption.js";
import { routingScopeSchema, type RoutingScope } from "./routing-scope.js";
import {
  stateAwsMediaConnectOperationsApiSchema,
  type StateAwsMediaConnectOperationsApi,
} from "./state-aws-media-connect-operations-api.js";
import { tierSchema, type Tier } from "./tier.js";

export type RouterInput = {
  /** The name of the router input. */
  name: string;
  /** The Amazon Resource Name (ARN) of the router input. */
  arn: string;
  /** The unique identifier of the router input. */
  id: string;
  /** The current state of the router input. */
  state: StateAwsMediaConnectOperationsApi;
  /** The type of the router input. */
  inputType: InputType;
  /** Exactly one member is set. */
  configuration: RouterInputConfiguration;
  /** The number of router outputs associated with the router input. */
  routedOutputs: number;
  /** The maximum number of outputs that can be simultaneously routed to this input. */
  maximumRoutedOutputs?: number;
  /** The Amazon Web Services Region where the router input is located. */
  regionName: string;
  /** The Availability Zone of the router input. */
  availabilityZone: string;
  /** The maximum bitrate for the router input. */
  maximumBitrate: number;
  /**
   * The tier level for the router input. The tier sets the maximum bitrate, in Mbps, for the router
   * input. Valid values include the following: INPUT_20 – 20 Mbps INPUT_50 – 50 Mbps INPUT_100 –
   * 100 Mbps INPUT_250 – 250 Mbps INPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps tiers are
   * high-bitrate tiers that support TR-07 (JPEG XS) workflows.
   */
  tier: Tier;
  /** Indicates whether the router input is configured for Regional or global routing. */
  routingScope: RoutingScope;
  /** The timestamp when the router input was created. */
  createdAt: string;
  /** The timestamp when the router input was last updated. */
  updatedAt: string;
  /** The messages associated with the router input. */
  messages: RouterInputMessage[];
  transitEncryption: RouterInputTransitEncryption;
  /** Key-value pairs that can be used to tag and organize this router input. */
  tags: Record<string, string>;
  /** Exactly one member is set. */
  streamDetails: RouterInputStreamDetails;
  /** The IP address of the router input. */
  ipAddress?: string;
  /** The type of maintenance configuration applied to this router input. */
  maintenanceType: MaintenanceType;
  /** Exactly one member is set. */
  maintenanceConfiguration: MaintenanceConfiguration;
  /** The type of maintenance schedule currently in effect for this router input. */
  maintenanceScheduleType?: MaintenanceScheduleType;
  /** Exactly one member is set. */
  maintenanceSchedule?: MaintenanceSchedule;
  /** The type of content quality analysis applied to the router input. @default "CONTENT_LEVEL" */
  contentQualityAnalysisType?: "CONTENT_LEVEL";
  /** Exactly one member is set. */
  contentQualityAnalysisConfiguration: RouterContentQualityAnalysisConfiguration;
  /**
   * The Amazon Resource Names (ARNs) of one or more destination endpoints that are associated with
   * this router input.
   */
  associatedDestinationEndpointArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputSchema: Schema<RouterInput> = s.object<RouterInput>(
  {
    name: s.string(),
    arn: s.string(),
    id: s.string(),
    state: stateAwsMediaConnectOperationsApiSchema,
    inputType: inputTypeSchema,
    configuration: routerInputConfigurationSchema,
    routedOutputs: s.int(),
    maximumRoutedOutputs: s.optional(s.int()),
    regionName: s.string(),
    availabilityZone: s.string(),
    maximumBitrate: s.int(),
    tier: tierSchema,
    routingScope: routingScopeSchema,
    createdAt: s.string(),
    updatedAt: s.string(),
    messages: s.array(s.lazy(() => routerInputMessageSchema)),
    transitEncryption: routerInputTransitEncryptionSchema,
    tags: s.record(s.string(), s.string()),
    streamDetails: routerInputStreamDetailsSchema,
    ipAddress: s.optional(s.string()),
    maintenanceType: maintenanceTypeSchema,
    maintenanceConfiguration: maintenanceConfigurationSchema,
    maintenanceScheduleType: s.optional(s.lazy(() => maintenanceScheduleTypeSchema)),
    maintenanceSchedule: s.optional(s.lazy(() => maintenanceScheduleSchema)),
    contentQualityAnalysisType: s.defaulted(s.literal("CONTENT_LEVEL"), "CONTENT_LEVEL"),
    contentQualityAnalysisConfiguration: routerContentQualityAnalysisConfigurationSchema,
    associatedDestinationEndpointArns: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      id: "Id",
      state: "State",
      inputType: "InputType",
      configuration: "Configuration",
      routedOutputs: "RoutedOutputs",
      maximumRoutedOutputs: "MaximumRoutedOutputs",
      regionName: "RegionName",
      availabilityZone: "AvailabilityZone",
      maximumBitrate: "MaximumBitrate",
      tier: "Tier",
      routingScope: "RoutingScope",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      messages: "Messages",
      transitEncryption: "TransitEncryption",
      tags: "Tags",
      streamDetails: "StreamDetails",
      ipAddress: "IpAddress",
      maintenanceType: "MaintenanceType",
      maintenanceConfiguration: "MaintenanceConfiguration",
      maintenanceScheduleType: "MaintenanceScheduleType",
      maintenanceSchedule: "MaintenanceSchedule",
      contentQualityAnalysisType: "ContentQualityAnalysisType",
      contentQualityAnalysisConfiguration: "ContentQualityAnalysisConfiguration",
      associatedDestinationEndpointArns: "AssociatedDestinationEndpointArns",
    },
  },
  { additionalProperties: s.json() },
);
