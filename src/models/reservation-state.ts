import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of your reservation. */
export const ReservationState = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Processing: "PROCESSING",
  Canceled: "CANCELED",
} as const;
export type ReservationState = (typeof ReservationState)[keyof typeof ReservationState] | (string & {});

export const reservationStateSchema: EnumSchema<ReservationState> =
  s.enumOf<ReservationState>(ReservationState);
