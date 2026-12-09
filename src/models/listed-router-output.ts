import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maintenanceScheduleTypeListedRouterOutputSchema,
  type MaintenanceScheduleTypeListedRouterOutput,
} from "./maintenance-schedule-type-listed-router-output.js";
import { maintenanceScheduleSchema, type MaintenanceSchedule } from "./maintenance-schedule.js";
import { outputTypeSchema, type OutputType } from "./output-type.js";
import { routedStateSchema, type RoutedState } from "./routed-state.js";
import {
  routingScopeVariantOnvndgSchema,
  type RoutingScopeVariantOnvndg,
} from "./routing-scope-variant-onvndg.js";
import { stateVariantBcoaujSchema, type StateVariantBcoauj } from "./state-variant-bcoauj.js";

export type ListedRouterOutput = {
  /** The name of the router output. */
  name: string;
  /** The Amazon Resource Name (ARN) of the router output. */
  arn: string;
  /** The unique identifier of the router output. */
  id: string;
  /** The type of the router output. */
  outputType: OutputType;
  /** The overall state of the router output. */
  state: StateVariantBcoauj;
  /** The current state of the association between the router output and its input. */
  routedState: RoutedState;
  /** The AAmazon Web Services Region where the router output is located. */
  regionName: string;
  /** The Availability Zone of the router output. */
  availabilityZone: string;
  /** The maximum bitrate of the router output. */
  maximumBitrate: number;
  /** Indicates whether the router output is configured for Regional or global routing. */
  routingScope: RoutingScopeVariantOnvndg;
  /** The timestamp when the router output was created. */
  createdAt: string;
  /** The timestamp when the router output was last updated. */
  updatedAt: string;
  /** The number of messages associated with the router output. */
  messageCount: number;
  /** The ARN of the router input associated with the output. */
  routedInputArn?: string;
  /** The ARN of the network interface associated with the router output. */
  networkInterfaceArn?: string;
  /** The type of maintenance schedule currently associated with the listed router output. */
  maintenanceScheduleType?: MaintenanceScheduleTypeListedRouterOutput;
  /** Exactly one member is set. */
  maintenanceSchedule?: MaintenanceSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listedRouterOutputSchema: Schema<ListedRouterOutput> = s.object<ListedRouterOutput>(
  {
    name: s.string(),
    arn: s.string(),
    id: s.string(),
    outputType: outputTypeSchema,
    state: stateVariantBcoaujSchema,
    routedState: routedStateSchema,
    regionName: s.string(),
    availabilityZone: s.string(),
    maximumBitrate: s.int(),
    routingScope: routingScopeVariantOnvndgSchema,
    createdAt: s.string(),
    updatedAt: s.string(),
    messageCount: s.int(),
    routedInputArn: s.optional(s.string()),
    networkInterfaceArn: s.optional(s.string()),
    maintenanceScheduleType: s.optional(s.lazy(() => maintenanceScheduleTypeListedRouterOutputSchema)),
    maintenanceSchedule: s.optional(s.lazy(() => maintenanceScheduleSchema)),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      id: "Id",
      outputType: "OutputType",
      state: "State",
      routedState: "RoutedState",
      regionName: "RegionName",
      availabilityZone: "AvailabilityZone",
      maximumBitrate: "MaximumBitrate",
      routingScope: "RoutingScope",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      messageCount: "MessageCount",
      routedInputArn: "RoutedInputArn",
      networkInterfaceArn: "NetworkInterfaceArn",
      maintenanceScheduleType: "MaintenanceScheduleType",
      maintenanceSchedule: "MaintenanceSchedule",
    },
  },
  { additionalProperties: s.json() },
);
