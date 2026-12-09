import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addBridgeOutputsResponseSchema,
  type AddBridgeOutputsResponse,
} from "../models/add-bridge-outputs-response.js";
import {
  addBridgeSourcesResponseSchema,
  type AddBridgeSourcesResponse,
} from "../models/add-bridge-sources-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createBridgeResponseSchema, type CreateBridgeResponse } from "../models/create-bridge-response.js";
import {
  createBridge420ExceptionSchema,
  type CreateBridge420Exception,
} from "../models/create-bridge420-exception.js";
import { deleteBridgeResponseSchema, type DeleteBridgeResponse } from "../models/delete-bridge-response.js";
import {
  describeBridgeResponseSchema,
  type DescribeBridgeResponse,
} from "../models/describe-bridge-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listBridgesResponseSchema, type ListBridgesResponse } from "../models/list-bridges-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  removeBridgeOutputResponseSchema,
  type RemoveBridgeOutputResponse,
} from "../models/remove-bridge-output-response.js";
import {
  removeBridgeSourceResponseSchema,
  type RemoveBridgeSourceResponse,
} from "../models/remove-bridge-source-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateBridgeOutputResponseSchema,
  type UpdateBridgeOutputResponse,
} from "../models/update-bridge-output-response.js";
import { updateBridgeResponseSchema, type UpdateBridgeResponse } from "../models/update-bridge-response.js";
import {
  updateBridgeSourceResponseSchema,
  type UpdateBridgeSourceResponse,
} from "../models/update-bridge-source-response.js";
import {
  updateBridgeStateResponseSchema,
  type UpdateBridgeStateResponse,
} from "../models/update-bridge-state-response.js";
import {
  v1BridgesOutputsRequestUpdateBridgeOutputSchema,
  type V1BridgesOutputsRequestUpdateBridgeOutput,
} from "../models/v1-bridges-outputs-request-update-bridge-output.js";
import {
  v1BridgesOutputsRequestSchema,
  type V1BridgesOutputsRequest,
} from "../models/v1-bridges-outputs-request.js";
import {
  v1BridgesRequestUpdateBridgeSchema,
  type V1BridgesRequestUpdateBridge,
} from "../models/v1-bridges-request-update-bridge.js";
import { v1BridgesRequestSchema, type V1BridgesRequest } from "../models/v1-bridges-request.js";
import {
  v1BridgesSourcesRequestUpdateBridgeSourceSchema,
  type V1BridgesSourcesRequestUpdateBridgeSource,
} from "../models/v1-bridges-sources-request-update-bridge-source.js";
import {
  v1BridgesSourcesRequestSchema,
  type V1BridgesSourcesRequest,
} from "../models/v1-bridges-sources-request.js";
import {
  v1BridgesStateRequestSchema,
  type V1BridgesStateRequest,
} from "../models/v1-bridges-state-request.js";
import type { Servers } from "../servers.js";

export class Bridges {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Bridge Outputs
   *
   * @remarks
   * Adds outputs to an existing bridge.
   *
   * @returns Success
   *
   * @throws {@link Bridges.AddBridgeOutputsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addBridgeOutputs(
    request: Bridges.AddBridgeOutputsRequest,
    options?: RequestOptions,
  ): ApiPromise<AddBridgeOutputsResponse, Bridges.AddBridgeOutputsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/outputs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BridgeArn", value: request.bridgeArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesOutputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addBridgeOutputsResponseSchema },
        errorFactory: Bridges.AddBridgeOutputsError,
      },
      options,
    );
  }

  /**
   * Add Bridge Sources
   *
   * @remarks
   * Adds sources to an existing bridge.
   *
   * @returns Success
   *
   * @throws {@link Bridges.AddBridgeSourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addBridgeSources(
    request: Bridges.AddBridgeSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<AddBridgeSourcesResponse, Bridges.AddBridgeSourcesError> {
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
        errorFactory: Bridges.AddBridgeSourcesError,
      },
      options,
    );
  }

  /**
   * Create Bridge
   *
   * @remarks
   * Creates a new bridge. The request must include one source.
   *
   * @returns Success
   *
   * @throws {@link Bridges.CreateBridgeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBridge(
    request: Bridges.CreateBridgeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateBridgeResponse, Bridges.CreateBridgeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/bridges"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => v1BridgesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createBridgeResponseSchema },
        errorFactory: Bridges.CreateBridgeError,
      },
      options,
    );
  }

  /**
   * Delete Bridge
   *
   * @remarks
   * Deletes a bridge. Before you can delete a bridge, you must stop the bridge.
   *
   * @returns Success
   *
   * @throws {@link Bridges.DeleteBridgeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBridge(
    request: Bridges.DeleteBridgeRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteBridgeResponse, Bridges.DeleteBridgeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BridgeArn", value: request.bridgeArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteBridgeResponseSchema },
        errorFactory: Bridges.DeleteBridgeError,
      },
      options,
    );
  }

  /**
   * Describe Bridge
   *
   * @remarks
   * Displays the details of a bridge.
   *
   * @returns Success
   *
   * @throws {@link Bridges.DescribeBridgeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeBridge(
    request: Bridges.DescribeBridgeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeBridgeResponse, Bridges.DescribeBridgeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BridgeArn", value: request.bridgeArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeBridgeResponseSchema },
        errorFactory: Bridges.DescribeBridgeError,
      },
      options,
    );
  }

  /**
   * List Bridges
   *
   * @remarks
   * Displays a list of bridges that are associated with this account and an optionally specified
   * Amazon Resource Name (ARN). This request returns a paginated result.
   *
   * @returns Success
   *
   * @throws {@link Bridges.ListBridgesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBridges(
    request: Bridges.ListBridgesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBridgesResponse, Bridges.ListBridgesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/bridges"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "filterArn", value: request.filterArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBridgesResponseSchema },
        errorFactory: Bridges.ListBridgesError,
      },
      options,
    );
  }

  /**
   * Remove Bridge Output
   *
   * @remarks
   * Removes an output from a bridge.
   *
   * @returns Success
   *
   * @throws {@link Bridges.RemoveBridgeOutputError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeBridgeOutput(
    request: Bridges.RemoveBridgeOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<RemoveBridgeOutputResponse, Bridges.RemoveBridgeOutputError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/outputs/{OutputName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "BridgeArn", value: request.bridgeArn, schema: s.string() },
          { name: "OutputName", value: request.outputName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeBridgeOutputResponseSchema },
        errorFactory: Bridges.RemoveBridgeOutputError,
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
   * @throws {@link Bridges.RemoveBridgeSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeBridgeSource(
    request: Bridges.RemoveBridgeSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<RemoveBridgeSourceResponse, Bridges.RemoveBridgeSourceError> {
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
        errorFactory: Bridges.RemoveBridgeSourceError,
      },
      options,
    );
  }

  /**
   * Update Bridge
   *
   * @remarks
   * Updates the bridge.
   *
   * @returns Success
   *
   * @throws {@link Bridges.UpdateBridgeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBridge(
    request: Bridges.UpdateBridgeRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBridgeResponse, Bridges.UpdateBridgeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BridgeArn", value: request.bridgeArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesRequestUpdateBridgeSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBridgeResponseSchema },
        errorFactory: Bridges.UpdateBridgeError,
      },
      options,
    );
  }

  /**
   * Update Bridge Output
   *
   * @remarks
   * Updates an existing bridge output.
   *
   * @returns Success
   *
   * @throws {@link Bridges.UpdateBridgeOutputError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBridgeOutput(
    request: Bridges.UpdateBridgeOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBridgeOutputResponse, Bridges.UpdateBridgeOutputError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/outputs/{OutputName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "BridgeArn", value: request.bridgeArn, schema: s.string() },
          { name: "OutputName", value: request.outputName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesOutputsRequestUpdateBridgeOutputSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBridgeOutputResponseSchema },
        errorFactory: Bridges.UpdateBridgeOutputError,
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
   * @throws {@link Bridges.UpdateBridgeSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBridgeSource(
    request: Bridges.UpdateBridgeSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBridgeSourceResponse, Bridges.UpdateBridgeSourceError> {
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
        errorFactory: Bridges.UpdateBridgeSourceError,
      },
      options,
    );
  }

  /**
   * Update Bridge State
   *
   * @remarks
   * Updates the bridge state.
   *
   * @returns Success
   *
   * @throws {@link Bridges.UpdateBridgeStateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBridgeState(
    request: Bridges.UpdateBridgeStateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBridgeStateResponse, Bridges.UpdateBridgeStateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/state"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BridgeArn", value: request.bridgeArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBridgeStateResponseSchema },
        errorFactory: Bridges.UpdateBridgeStateError,
      },
      options,
    );
  }
}

export namespace Bridges {
  export type AddBridgeOutputsRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    body?: V1BridgesOutputsRequest;
  };

  export class AddBridgeOutputsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddBridgeOutputsError> = [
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

  export type AddBridgeSourcesRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    body?: V1BridgesSourcesRequest;
  };

  export class AddBridgeSourcesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddBridgeSourcesError> = [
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

  export type CreateBridgeRequest = {
    body?: V1BridgesRequest;
  };

  export class CreateBridgeError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"createBridge420Exception", CreateBridge420Exception>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBridgeError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 420,
        kind: "createBridge420Exception",
        decode: { kind: "json", schema: createBridge420ExceptionSchema },
      },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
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

  export type DeleteBridgeRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to delete. */
    bridgeArn: string;
  };

  export class DeleteBridgeError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBridgeError> = [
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

  export type DescribeBridgeRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to describe. */
    bridgeArn: string;
  };

  export class DescribeBridgeError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBridgeError> = [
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

  export type ListBridgesRequest = {
    /** Filter the list results to display only the bridges associated with the selected ARN. */
    filterArn?: string;
    /**
     * The maximum number of results to return per API request. For example, you submit a
     * ListBridges request with MaxResults set at 5. Although 20 items match your request, the
     * service returns no more than the first 5 items. (The service also returns a NextToken value
     * that you can use to fetch the next batch of results.) The service might return fewer results
     * than the MaxResults value. If MaxResults is not included in the request, the service defaults
     * to pagination with a maximum of 10 results per page.
     */
    maxResults?: number;
    /**
     * The token that identifies the batch of results that you want to see. For example, you submit
     * a ListBridges request with MaxResults set at 5. The service returns the first batch of
     * results (up to 5) and a NextToken value. To see the next batch of results, you can submit the
     * ListBridges request a second time and specify the NextToken value.
     */
    nextToken?: string;
  };

  export class ListBridgesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBridgesError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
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

  export type RemoveBridgeOutputRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    /** The name of the bridge output that you want to remove. */
    outputName: string;
  };

  export class RemoveBridgeOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveBridgeOutputError> = [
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

  export type RemoveBridgeSourceRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    /** The name of the bridge source that you want to remove. */
    sourceName: string;
  };

  export class RemoveBridgeSourceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveBridgeSourceError> = [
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

  export type UpdateBridgeRequest = {
    /** TheAmazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    body?: V1BridgesRequestUpdateBridge;
  };

  export class UpdateBridgeError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBridgeError> = [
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

  export type UpdateBridgeOutputRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    /** Tname of the output that you want to update. */
    outputName: string;
    body?: V1BridgesOutputsRequestUpdateBridgeOutput;
  };

  export class UpdateBridgeOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBridgeOutputError> = [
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

  export type UpdateBridgeSourceRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    /** The name of the source that you want to update. */
    sourceName: string;
    body?: V1BridgesSourcesRequestUpdateBridgeSource;
  };

  export class UpdateBridgeSourceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBridgeSourceError> = [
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

  export type UpdateBridgeStateRequest = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update the state of. */
    bridgeArn: string;
    body?: V1BridgesStateRequest;
  };

  export class UpdateBridgeStateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBridgeStateError> = [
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
}
