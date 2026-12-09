import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSpecificationSchema, type ResourceSpecification } from "./resource-specification.js";

export type Offering = {
  /**
   * The type of currency that is used for billing. The currencyCode used for all reservations is US
   * dollars.
   */
  currencyCode: string;
  /** The length of time that your reservation would be active. */
  duration: number;
  /** The unit of measurement for the duration of the offering. @default "MONTHS" */
  durationUnits?: "MONTHS";
  /** The Amazon Resource Name (ARN) that MediaConnect assigns to the offering. */
  offeringArn: string;
  /** A description of the offering. */
  offeringDescription: string;
  /** The cost of a single unit. This value, in combination with priceUnits, makes up the rate. */
  pricePerUnit: string;
  /**
   * The unit of measurement that is used for billing. This value, in combination with pricePerUnit,
   * makes up the rate.
   *
   * @default "HOURLY"
   */
  priceUnits?: "HOURLY";
  resourceSpecification: ResourceSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offeringSchema: Schema<Offering> = s.object<Offering>(
  {
    currencyCode: s.string(),
    duration: s.int(),
    durationUnits: s.defaulted(s.literal("MONTHS"), "MONTHS"),
    offeringArn: s.string(),
    offeringDescription: s.string(),
    pricePerUnit: s.string(),
    priceUnits: s.defaulted(s.literal("HOURLY"), "HOURLY"),
    resourceSpecification: resourceSpecificationSchema,
    _keysMap: {
      currencyCode: "CurrencyCode",
      duration: "Duration",
      durationUnits: "DurationUnits",
      offeringArn: "OfferingArn",
      offeringDescription: "OfferingDescription",
      pricePerUnit: "PricePerUnit",
      priceUnits: "PriceUnits",
      resourceSpecification: "ResourceSpecification",
    },
  },
  { additionalProperties: s.json() },
);
