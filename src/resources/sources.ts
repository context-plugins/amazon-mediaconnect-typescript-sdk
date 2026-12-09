import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addBridgeSourcesResponseSchema,
  type AddBridgeSourcesResponse,
} from "../models/add-bridge-sources-response.js";
import {
  addFlowSourcesResponseSchema,
  type AddFlowSourcesResponse,
} from "../models/add-flow-sources-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  removeBridgeSourceResponseSchema,
  type RemoveBridgeSourceResponse,
} from "../models/remove-bridge-source-response.js";
import {
  removeFlowSourceResponseSchema,
  type RemoveFlowSourceResponse,
} from "../models/remove-flow-source-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateBridgeSourceResponseSchema,
  type UpdateBridgeSourceResponse,
} from "../models/update-bridge-source-response.js";
import {
  updateFlowSourceResponseSchema,
  type UpdateFlowSourceResponse,
} from "../models/update-flow-source-response.js";
import {
  v1BridgesSourcesRequestUpdateBridgeSourceSchema,
  type V1BridgesSourcesRequestUpdateBridgeSource,
} from "../models/v1-bridges-sources-request-update-bridge-source.js";
import {
  v1BridgesSourcesRequestSchema,
  type V1BridgesSourcesRequest,
} from "../models/v1-bridges-sources-request.js";
import {
  v1FlowsSourceRequestUpdateFlowSourceSchema,
  type V1FlowsSourceRequestUpdateFlowSource,
} from "../models/v1-flows-source-request-update-flow-source.js";
import { v1FlowsSourceRequestSchema, type V1FlowsSourceRequest } from "../models/v1-flows-source-request.js";
import type { Servers } from "../servers.js";

export class Sources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Bridge Sources
   *
   * @remarks
   * Adds sources to an existing bridge.
   *
   * @returns Success
   *
   * @throws {@link Sources.AddBridgeSources2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addBridgeSources2(
    request: Sources.AddBridgeSources2Request,
    options?: RequestOptions,
  ): ApiPromise<AddBridgeSourcesResponse, Sources.AddBridgeSources2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/sources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BridgeArn", value: request.bridgeArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesSourcesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addBridgeSourcesResponseSchema },
        errorFactory: Sources.AddBridgeSources2Error,
      },
      options,
    );
  }

  /**
   * Add Flow Sources
   *
   * @remarks
   * Adds sources to a flow.
   *
   * @returns Success
   *
   * @throws {@link Sources.AddFlowSources3Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowSources3(
    request: Sources.AddFlowSources3Request,
    options?: RequestOptions,
  ): ApiPromise<AddFlowSourcesResponse, Sources.AddFlowSources3Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/source"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsSourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addFlowSourcesResponseSchema },
        errorFactory: Sources.AddFlowSources3Error,
      },
      options,
    );
  }

  /**
   * Remove Bridge Source
   *
   * @remarks
   * Removes a source from a bridge.
   *
   * @returns Success
   *
   * @throws {@link Sources.RemoveBridgeSource2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeBridgeSource2(
    request: Sources.RemoveBridgeSource2Request,
    options?: RequestOptions,
  ): ApiPromise<RemoveBridgeSourceResponse, Sources.RemoveBridgeSource2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/sources/{SourceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "BridgeArn", value: request.bridgeArn, schema: s.string() },
          { name: "SourceName", value: request.sourceName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeBridgeSourceResponseSchema },
        errorFactory: Sources.RemoveBridgeSource2Error,
      },
      options,
    );
  }

  /**
   * Remove Flow Source
   *
   * @remarks
   * Removes a source from an existing flow. This request can be made only if there is more than one
   * source on the flow.
   *
   * @returns Success
   *
   * @throws {@link Sources.RemoveFlowSource3Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowSource3(
    request: Sources.RemoveFlowSource3Request,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowSourceResponse, Sources.RemoveFlowSource3Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/source/{SourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "SourceArn", value: request.sourceArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeFlowSourceResponseSchema },
        errorFactory: Sources.RemoveFlowSource3Error,
      },
      options,
    );
  }

  /**
   * Update Bridge Source
   *
   * @remarks
   * Updates an existing bridge source.
   *
   * @returns Success
   *
   * @throws {@link Sources.UpdateBridgeSource2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBridgeSource2(
    request: Sources.UpdateBridgeSource2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateBridgeSourceResponse, Sources.UpdateBridgeSource2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/sources/{SourceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "BridgeArn", value: request.bridgeArn, schema: s.string() },
          { name: "SourceName", value: request.sourceName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesSourcesRequestUpdateBridgeSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBridgeSourceResponseSchema },
        errorFactory: Sources.UpdateBridgeSource2Error,
      },
      options,
    );
  }

  /**
   * Update Flow Source
   *
   * @remarks
   * Updates the source of a flow. Because UpdateFlowSources and UpdateFlow are separate operations,
   * you can't change both the source type AND the flow size in a single request. If you have a
   * MEDIUM flow and you want to change the flow source to NDI®: First, use the UpdateFlow operation
   * to upgrade the flow size to LARGE. After that, you can then use the UpdateFlowSource operation
   * to configure the NDI source. If you're switching from an NDI source to a transport stream (TS)
   * source and want to downgrade the flow size: First, use the UpdateFlowSource operation to change
   * the flow source type. After that, you can then use the UpdateFlow operation to downgrade the
   * flow size to MEDIUM.
   *
   * @returns Success
   *
   * @throws {@link Sources.UpdateFlowSource3Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowSource3(
    request: Sources.UpdateFlowSource3Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowSourceResponse, Sources.UpdateFlowSource3Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/source/{SourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "SourceArn", value: request.sourceArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsSourceRequestUpdateFlowSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowSourceResponseSchema },
        errorFactory: Sources.UpdateFlowSource3Error,
      },
      options,
    );
  }
}

export namespace Sources {
  export type AddBridgeSources2Request = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    body?: V1BridgesSourcesRequest;
  };

  export class AddBridgeSources2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddBridgeSources2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type AddFlowSources3Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to update. */
    flowArn: string;
    body?: V1FlowsSourceRequest;
  };

  export class AddFlowSources3Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowSources3Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type RemoveBridgeSource2Request = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    /** The name of the bridge source that you want to remove. */
    sourceName: string;
  };

  export class RemoveBridgeSource2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveBridgeSource2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type RemoveFlowSource3Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to remove a source from. */
    flowArn: string;
    /** The ARN of the source that you want to remove. */
    sourceArn: string;
  };

  export class RemoveFlowSource3Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowSource3Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateBridgeSource2Request = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    /** The name of the source that you want to update. */
    sourceName: string;
    body?: V1BridgesSourcesRequestUpdateBridgeSource;
  };

  export class UpdateBridgeSource2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBridgeSource2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateFlowSource3Request = {
    /** The ARN of the flow that you want to update. */
    flowArn: string;
    /** The ARN of the source that you want to update. */
    sourceArn: string;
    body?: V1FlowsSourceRequestUpdateFlowSource;
  };

  export class UpdateFlowSource3Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowSource3Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }
}
