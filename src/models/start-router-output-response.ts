import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceScheduleSchema, type MaintenanceSchedule } from "./maintenance-schedule.js";
import {
  stateStartRouterOutputResponseSchema,
  type StateStartRouterOutputResponse,
} from "./state-start-router-output-response.js";

export type StartRouterOutputResponse = {
  /** The Amazon Resource Name (ARN) of the router output that was started. */
  arn: string;
  /** The name of the router output that was started. */
  name: string;
  /** The current state of the router output after being started. */
  state: StateStartRouterOutputResponse;
  /** The type of maintenance schedule associated with the router output. @default "WINDOW" */
  maintenanceScheduleType?: "WINDOW";
  /** Exactly one member is set. */
  maintenanceSchedule: MaintenanceSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRouterOutputResponseSchema: Schema<StartRouterOutputResponse> =
  s.object<StartRouterOutputResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateStartRouterOutputResponseSchema,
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
