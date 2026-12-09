import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceSchema, type Maintenance } from "./maintenance.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";
import { statusSchema, type Status } from "./status.js";

export type ListedFlow = {
  /** The Availability Zone that the flow was created in. */
  availabilityZone: string;
  /** A description of the flow. */
  description: string;
  /** The ARN of the flow. */
  flowArn: string;
  /** The name of the flow. */
  name: string;
  /**
   * The type of source. This value is either owned (originated somewhere other than an MediaConnect
   * flow owned by another Amazon Web Services account) or entitled (originated at a MediaConnect
   * flow owned by another Amazon Web Services account).
   */
  sourceType: SourceType;
  /** The current status of the flow. */
  status: Status;
  maintenance?: Maintenance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listedFlowSchema: Schema<ListedFlow> = s.object<ListedFlow>(
  {
    availabilityZone: s.string(),
    description: s.string(),
    flowArn: s.string(),
    name: s.string(),
    sourceType: sourceTypeSchema,
    status: statusSchema,
    maintenance: s.optional(s.lazy(() => maintenanceSchema)),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      description: "Description",
      flowArn: "FlowArn",
      name: "Name",
      sourceType: "SourceType",
      status: "Status",
      maintenance: "Maintenance",
    },
  },
  { additionalProperties: s.json() },
);
