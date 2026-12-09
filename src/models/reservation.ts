import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationStateSchema, type ReservationState } from "./reservation-state.js";
import { resourceSpecificationSchema, type ResourceSpecification } from "./resource-specification.js";

export type Reservation = {
  /**
   * The type of currency that is used for billing. The currencyCode used for your reservation is US
   * dollars.
   */
  currencyCode: string;
  /**
   * The length of time that this reservation is active. MediaConnect defines this value in the
   * offering.
   */
  duration: number;
  /**
   * The unit of measurement for the duration of the reservation. MediaConnect defines this value in
   * the offering.
   *
   * @default "MONTHS"
   */
  durationUnits?: "MONTHS";
  /**
   * The day and time that this reservation expires. This value is calculated based on the start
   * date and time that you set and the offering's duration.
   */
  end: string;
  /** The Amazon Resource Name (ARN) that MediaConnect assigns to the offering. */
  offeringArn: string;
  /** A description of the offering. MediaConnect defines this value in the offering. */
  offeringDescription: string;
  /**
   * The cost of a single unit. This value, in combination with priceUnits, makes up the rate.
   * MediaConnect defines this value in the offering.
   */
  pricePerUnit: string;
  /**
   * The unit of measurement that is used for billing. This value, in combination with pricePerUnit,
   * makes up the rate. MediaConnect defines this value in the offering.
   *
   * @default "HOURLY"
   */
  priceUnits?: "HOURLY";
  /**
   * The Amazon Resource Name (ARN) that MediaConnect assigns to the reservation when you purchase
   * an offering.
   */
  reservationArn: string;
  /** The name that you assigned to the reservation when you purchased the offering. */
  reservationName: string;
  /** The status of your reservation. */
  reservationState: ReservationState;
  resourceSpecification: ResourceSpecification;
  /**
   * The day and time that the reservation becomes active. You set this value when you purchase the
   * offering.
   */
  start: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationSchema: Schema<Reservation> = s.object<Reservation>(
  {
    currencyCode: s.string(),
    duration: s.int(),
    durationUnits: s.defaulted(s.literal("MONTHS"), "MONTHS"),
    end: s.string(),
    offeringArn: s.string(),
    offeringDescription: s.string(),
    pricePerUnit: s.string(),
    priceUnits: s.defaulted(s.literal("HOURLY"), "HOURLY"),
    reservationArn: s.string(),
    reservationName: s.string(),
    reservationState: reservationStateSchema,
    resourceSpecification: resourceSpecificationSchema,
    start: s.string(),
    _keysMap: {
      currencyCode: "CurrencyCode",
      duration: "Duration",
      durationUnits: "DurationUnits",
      end: "End",
      offeringArn: "OfferingArn",
      offeringDescription: "OfferingDescription",
      pricePerUnit: "PricePerUnit",
      priceUnits: "PriceUnits",
      reservationArn: "ReservationArn",
      reservationName: "ReservationName",
      reservationState: "ReservationState",
      resourceSpecification: "ResourceSpecification",
      start: "Start",
    },
  },
  { additionalProperties: s.json() },
);
