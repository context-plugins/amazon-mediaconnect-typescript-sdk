import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fabricConfigurationSchema, type FabricConfiguration } from "./fabric-configuration.js";
import {
  maintenanceConfigurationSchema,
  type MaintenanceConfiguration,
} from "./maintenance-configuration.js";
import {
  maintenanceScheduleTypeRouterOutputSchema,
  type MaintenanceScheduleTypeRouterOutput,
} from "./maintenance-schedule-type-router-output.js";
import { maintenanceScheduleSchema, type MaintenanceSchedule } from "./maintenance-schedule.js";
import {
  maintenanceTypeRouterOutputSchema,
  type MaintenanceTypeRouterOutput,
} from "./maintenance-type-router-output.js";
import { outputTypeSchema, type OutputType } from "./output-type.js";
import { routedStateSchema, type RoutedState } from "./routed-state.js";
import {
  routerOutputConfigurationSchema,
  type RouterOutputConfiguration,
} from "./router-output-configuration.js";
import { routerOutputMessageSchema, type RouterOutputMessage } from "./router-output-message.js";
import {
  routerOutputStreamDetailsSchema,
  type RouterOutputStreamDetails,
} from "./router-output-stream-details.js";
import {
  routingScopeVariantOnvndgSchema,
  type RoutingScopeVariantOnvndg,
} from "./routing-scope-variant-onvndg.js";
import { stateVariantBcoaujSchema, type StateVariantBcoauj } from "./state-variant-bcoauj.js";
import { tierRouterOutputSchema, type TierRouterOutput } from "./tier-router-output.js";

export type RouterOutput = {
  /** The name of the router output. */
  name: string;
  /** The Amazon Resource Name (ARN) of the router output. */
  arn: string;
  /** The unique identifier of the router output. */
  id: string;
  /** The overall state of the router output. */
  state: StateVariantBcoauj;
  /** The type of the router output. */
  outputType: OutputType;
  /** Exactly one member is set. */
  configuration: RouterOutputConfiguration;
  /** The current state of the association between the router output and its input. */
  routedState: RoutedState;
  /** The Amazon Web Services Region where the router output is located. */
  regionName: string;
  /** The Availability Zone of the router output. */
  availabilityZone: string;
  /** The maximum bitrate for the router output. */
  maximumBitrate: number;
  /** Indicates whether the router output is configured for Regional or global routing. */
  routingScope: RoutingScopeVariantOnvndg;
  /**
   * The tier level for the router output. The tier sets the maximum bitrate, in Mbps, for the
   * router output. Valid values include the following: OUTPUT_20 – 20 Mbps OUTPUT_50 – 50 Mbps
   * OUTPUT_100 – 100 Mbps OUTPUT_250 – 250 Mbps OUTPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps
   * tiers are high-bitrate tiers that support TR-07 (JPEG XS) workflows.
   */
  tier: TierRouterOutput;
  /** The timestamp when the router output was created. */
  createdAt: string;
  /** The timestamp when the router output was last updated. */
  updatedAt: string;
  /** The messages associated with the router output. */
  messages: RouterOutputMessage[];
  /** Key-value pairs that can be used to tag and organize this router output. */
  tags: Record<string, string>;
  /** Exactly one member is set. */
  streamDetails: RouterOutputStreamDetails;
  /** The IP address of the router output. */
  ipAddress?: string;
  /** The Amazon Resource Name (ARN) of the router input associated with the output. */
  routedInputArn?: string;
  /** The type of maintenance configuration applied to this router output. */
  maintenanceType: MaintenanceTypeRouterOutput;
  /** Exactly one member is set. */
  maintenanceConfiguration: MaintenanceConfiguration;
  /** The type of maintenance schedule currently in effect for this router output. */
  maintenanceScheduleType?: MaintenanceScheduleTypeRouterOutput;
  /** Exactly one member is set. */
  maintenanceSchedule?: MaintenanceSchedule;
  fabricConfiguration: FabricConfiguration;
  /**
   * The Amazon Resource Names (ARNs) of one or more source endpoints that are associated with this
   * router output.
   */
  associatedSourceEndpointArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputSchema: Schema<RouterOutput> = s.object<RouterOutput>(
  {
    name: s.string(),
    arn: s.string(),
    id: s.string(),
    state: stateVariantBcoaujSchema,
    outputType: outputTypeSchema,
    configuration: routerOutputConfigurationSchema,
    routedState: routedStateSchema,
    regionName: s.string(),
    availabilityZone: s.string(),
    maximumBitrate: s.int(),
    routingScope: routingScopeVariantOnvndgSchema,
    tier: tierRouterOutputSchema,
    createdAt: s.string(),
    updatedAt: s.string(),
    messages: s.array(s.lazy(() => routerOutputMessageSchema)),
    tags: s.record(s.string(), s.string()),
    streamDetails: routerOutputStreamDetailsSchema,
    ipAddress: s.optional(s.string()),
    routedInputArn: s.optional(s.string()),
    maintenanceType: maintenanceTypeRouterOutputSchema,
    maintenanceConfiguration: maintenanceConfigurationSchema,
    maintenanceScheduleType: s.optional(s.lazy(() => maintenanceScheduleTypeRouterOutputSchema)),
    maintenanceSchedule: s.optional(s.lazy(() => maintenanceScheduleSchema)),
    fabricConfiguration: fabricConfigurationSchema,
    associatedSourceEndpointArns: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      id: "Id",
      state: "State",
      outputType: "OutputType",
      configuration: "Configuration",
      routedState: "RoutedState",
      regionName: "RegionName",
      availabilityZone: "AvailabilityZone",
      maximumBitrate: "MaximumBitrate",
      routingScope: "RoutingScope",
      tier: "Tier",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      messages: "Messages",
      tags: "Tags",
      streamDetails: "StreamDetails",
      ipAddress: "IpAddress",
      routedInputArn: "RoutedInputArn",
      maintenanceType: "MaintenanceType",
      maintenanceConfiguration: "MaintenanceConfiguration",
      maintenanceScheduleType: "MaintenanceScheduleType",
      maintenanceSchedule: "MaintenanceSchedule",
      fabricConfiguration: "FabricConfiguration",
      associatedSourceEndpointArns: "AssociatedSourceEndpointArns",
    },
  },
  { additionalProperties: s.json() },
);
