import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeStateSchema, type BridgeState } from "./bridge-state.js";

export type ListedBridge = {
  /** The ARN of the bridge. */
  bridgeArn: string;
  /** The state of the bridge. */
  bridgeState: BridgeState;
  /** The type of the bridge. */
  bridgeType: string;
  /** The name of the bridge. */
  name: string;
  /** The ARN of the gateway associated with the bridge. */
  placementArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listedBridgeSchema: Schema<ListedBridge> = s.object<ListedBridge>(
  {
    bridgeArn: s.string(),
    bridgeState: bridgeStateSchema,
    bridgeType: s.string(),
    name: s.string(),
    placementArn: s.string(),
    _keysMap: {
      bridgeArn: "BridgeArn",
      bridgeState: "BridgeState",
      bridgeType: "BridgeType",
      name: "Name",
      placementArn: "PlacementArn",
    },
  },
  { additionalProperties: s.json() },
);
