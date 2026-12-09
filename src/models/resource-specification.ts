import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceSpecification = {
  /** The amount of outbound bandwidth that is discounted in the offering. */
  reservedBitrate?: number;
  /**
   * The type of resource and the unit that is being billed for.
   *
   * @default "Mbps_Outbound_Bandwidth"
   */
  resourceType?: "Mbps_Outbound_Bandwidth";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSpecificationSchema: Schema<ResourceSpecification> = s.object<ResourceSpecification>(
  {
    reservedBitrate: s.optional(s.int()),
    resourceType: s.defaulted(s.literal("Mbps_Outbound_Bandwidth"), "Mbps_Outbound_Bandwidth"),
    _keysMap: {
      reservedBitrate: "ReservedBitrate",
      resourceType: "ResourceType",
    },
  },
  { additionalProperties: s.json() },
);
