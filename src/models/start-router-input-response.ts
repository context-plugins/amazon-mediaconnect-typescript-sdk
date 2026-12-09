import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceScheduleSchema, type MaintenanceSchedule } from "./maintenance-schedule.js";
import {
  stateStartRouterInputResponseSchema,
  type StateStartRouterInputResponse,
} from "./state-start-router-input-response.js";

export type StartRouterInputResponse = {
  /** The ARN of the router input that was started. */
  arn: string;
  /** The name of the router input that was started. */
  name: string;
  /** The current state of the router input after being started. */
  state: StateStartRouterInputResponse;
  /** The type of maintenance schedule associated with the router input. @default "WINDOW" */
  maintenanceScheduleType?: "WINDOW";
  /** Exactly one member is set. */
  maintenanceSchedule: MaintenanceSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRouterInputResponseSchema: Schema<StartRouterInputResponse> =
  s.object<StartRouterInputResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateStartRouterInputResponseSchema,
      maintenanceScheduleType: s.defaulted(s.literal("WINDOW"), "WINDOW"),
      maintenanceSchedule: maintenanceScheduleSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        state: "State",
        maintenanceScheduleType: "MaintenanceScheduleType",
        maintenanceSchedule: "MaintenanceSchedule",
      },
    },
    { additionalProperties: s.json() },
  );
