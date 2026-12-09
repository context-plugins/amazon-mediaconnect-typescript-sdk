import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputTypeSchema, type InputType } from "./input-type.js";
import {
  maintenanceScheduleTypeListedRouterInputSchema,
  type MaintenanceScheduleTypeListedRouterInput,
} from "./maintenance-schedule-type-listed-router-input.js";
import { maintenanceScheduleSchema, type MaintenanceSchedule } from "./maintenance-schedule.js";
import { routingScopeSchema, type RoutingScope } from "./routing-scope.js";
import { stateListedRouterInputSchema, type StateListedRouterInput } from "./state-listed-router-input.js";

export type ListedRouterInput = {
  /** The name of the router input. */
  name: string;
  /** The Amazon Resource Name (ARN) of the router input. */
  arn: string;
  /** The unique identifier of the router input. */
  id: string;
  /** The type of the router input. */
  inputType: InputType;
  /** The overall state of the router input. */
  state: StateListedRouterInput;
  /** The number of router outputs that are associated with this router input. */
  routedOutputs: number;
  /** The Amazon Web Services Region where the router input is located. */
  regionName: string;
  /** The Availability Zone of the router input. */
  availabilityZone: string;
  /** The maximum bitrate of the router input. */
  maximumBitrate: number;
  /** Indicates whether the router input is configured for Regional or global routing. */
  routingScope: RoutingScope;
  /** The timestamp when the router input was created. */
  createdAt: string;
  /** The timestamp when the router input was last updated. */
  updatedAt: string;
  /** The number of messages associated with the router input. */
  messageCount: number;
  /** The ARN of the network interface associated with the router input. */
  networkInterfaceArn?: string;
  /** The type of maintenance schedule currently associated with the listed router input. */
  maintenanceScheduleType?: MaintenanceScheduleTypeListedRouterInput;
  /** Exactly one member is set. */
  maintenanceSchedule?: MaintenanceSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listedRouterInputSchema: Schema<ListedRouterInput> = s.object<ListedRouterInput>(
  {
    name: s.string(),
    arn: s.string(),
    id: s.string(),
    inputType: inputTypeSchema,
    state: stateListedRouterInputSchema,
    routedOutputs: s.int(),
    regionName: s.string(),
    availabilityZone: s.string(),
    maximumBitrate: s.int(),
    routingScope: routingScopeSchema,
    createdAt: s.string(),
    updatedAt: s.string(),
    messageCount: s.int(),
    networkInterfaceArn: s.optional(s.string()),
    maintenanceScheduleType: s.optional(s.lazy(() => maintenanceScheduleTypeListedRouterInputSchema)),
    maintenanceSchedule: s.optional(s.lazy(() => maintenanceScheduleSchema)),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      id: "Id",
      inputType: "InputType",
      state: "State",
      routedOutputs: "RoutedOutputs",
      regionName: "RegionName",
      availabilityZone: "AvailabilityZone",
      maximumBitrate: "MaximumBitrate",
      routingScope: "RoutingScope",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      messageCount: "MessageCount",
      networkInterfaceArn: "NetworkInterfaceArn",
      maintenanceScheduleType: "MaintenanceScheduleType",
      maintenanceSchedule: "MaintenanceSchedule",
    },
  },
  { additionalProperties: s.json() },
);
