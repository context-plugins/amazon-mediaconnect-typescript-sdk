import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1OfferingsRequest = {
  /** The name that you want to use for the reservation. */
  reservationName: string;
  /**
   * The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC).
   * You can specify any date and time between 12:00am on the first day of the current month to the
   * current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the
   * following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to
   * specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.
   */
  start: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1OfferingsRequestSchema: Schema<V1OfferingsRequest> = s.object<V1OfferingsRequest>(
  {
    reservationName: s.string(),
    start: s.string(),
    _keysMap: {
      reservationName: "ReservationName",
      start: "Start",
    },
  },
  { additionalProperties: s.json() },
);
