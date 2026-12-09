import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationSchema, type Reservation } from "./reservation.js";

export type ListReservationsResponse = {
  /**
   * The token that identifies the batch of results that you want to see. For example, you submit a
   * ListReservations request with MaxResults set at 5. The service returns the first batch of
   * results (up to 5) and a NextToken value. To see the next batch of results, you can submit the
   * ListReservations request a second time and specify the NextToken value.
   */
  nextToken?: string;
  /**
   * A list of all reservations that have been purchased by this account in the current Amazon Web
   * Services Region.
   */
  reservations?: Reservation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReservationsResponseSchema: Schema<ListReservationsResponse> =
  s.object<ListReservationsResponse>(
    {
      nextToken: s.optional(s.string()),
      reservations: s.optional(s.array(s.lazy(() => reservationSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reservations: "Reservations",
      },
    },
    { additionalProperties: s.json() },
  );
