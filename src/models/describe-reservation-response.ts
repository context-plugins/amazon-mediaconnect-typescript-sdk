import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationSchema, type Reservation } from "./reservation.js";

export type DescribeReservationResponse = {
  reservation?: Reservation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservationResponseSchema: Schema<DescribeReservationResponse> =
  s.object<DescribeReservationResponse>(
    {
      reservation: s.optional(s.lazy(() => reservationSchema)),
      _keysMap: {
        reservation: "Reservation",
      },
    },
    { additionalProperties: s.json() },
  );
