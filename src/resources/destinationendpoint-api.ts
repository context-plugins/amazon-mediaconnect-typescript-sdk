import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  batchGetDestinationEndpointResponseSchema,
  type BatchGetDestinationEndpointResponse,
} from "../models/batch-get-destination-endpoint-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  deregisterDestinationEndpointResponseSchema,
  type DeregisterDestinationEndpointResponse,
} from "../models/deregister-destination-endpoint-response.js";
import {
  destinationEndpointServiceQuotaExceededExceptionSchema,
  type DestinationEndpointServiceQuotaExceededException,
} from "../models/destination-endpoint-service-quota-exceeded-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getDestinationEndpointResponseSchema,
  type GetDestinationEndpointResponse,
} from "../models/get-destination-endpoint-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listDestinationEndpointsResponseSchema,
  type ListDestinationEndpointsResponse,
} from "../models/list-destination-endpoints-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  registerDestinationEndpointResponseSchema,
  type RegisterDestinationEndpointResponse,
} from "../models/register-destination-endpoint-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateDestinationEndpointResponseSchema,
  type UpdateDestinationEndpointResponse,
} from "../models/update-destination-endpoint-response.js";
import {
  v1DestinationEndpointRequestUpdateDestinationEndpointSchema,
  type V1DestinationEndpointRequestUpdateDestinationEndpoint,
} from "../models/v1-destination-endpoint-request-update-destination-endpoint.js";
import {
  v1DestinationEndpointRequestSchema,
  type V1DestinationEndpointRequest,
} from "../models/v1-destination-endpoint-request.js";
import {
  v1DestinationEndpointsRequestSchema,
  type V1DestinationEndpointsRequest,
} from "../models/v1-destination-endpoints-request.js";
import type { Servers } from "../servers.js";

export class DestinationendpointApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Destination Endpoint
   *
   * @remarks
   * Retrieves information about multiple destination endpoints in a single request.
   *
   * @returns Success
   *
   * @throws {@link DestinationendpointApi.BatchGetDestinationEndpointApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetDestinationEndpoint(
    request: DestinationendpointApi.BatchGetDestinationEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchGetDestinationEndpointResponse,
    DestinationendpointApi.BatchGetDestinationEndpointApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/destinationEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetDestinationEndpointResponseSchema },
        errorFactory: DestinationendpointApi.BatchGetDestinationEndpointApiError,
      },
      options,
    );
  }

  /**
   * Deregister Destination Endpoint
   *
   * @remarks
   * Deregisters a destination endpoint from MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link DestinationendpointApi.DeregisterDestinationEndpointError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterDestinationEndpoint(
    request: DestinationendpointApi.DeregisterDestinationEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeregisterDestinationEndpointResponse,
    DestinationendpointApi.DeregisterDestinationEndpointError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/destinationEndpoint/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deregisterDestinationEndpointResponseSchema },
        errorFactory: DestinationendpointApi.DeregisterDestinationEndpointError,
      },
      options,
    );
  }

  /**
   * Get Destination Endpoint
   *
   * @remarks
   * Retrieves information about a destination endpoint.
   *
   * @returns Success
   *
   * @throws {@link DestinationendpointApi.GetDestinationEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDestinationEndpoint(
    request: DestinationendpointApi.GetDestinationEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDestinationEndpointResponse, DestinationendpointApi.GetDestinationEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/destinationEndpoint/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDestinationEndpointResponseSchema },
        errorFactory: DestinationendpointApi.GetDestinationEndpointError,
      },
      options,
    );
  }

  /**
   * List Destination Endpoints
   *
   * @remarks
   * Retrieves a list of the destination endpoints in your account. The results are paginated. Use
   * the NextToken value that's returned to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link DestinationendpointApi.ListDestinationEndpointsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDestinationEndpoints(
    request: DestinationendpointApi.ListDestinationEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDestinationEndpointsResponse, DestinationendpointApi.ListDestinationEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/destinationEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DestinationEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDestinationEndpointsResponseSchema },
        errorFactory: DestinationendpointApi.ListDestinationEndpointsError,
      },
      options,
    );
  }

  /**
   * Register Destination Endpoint
   *
   * @remarks
   * Registers a new destination endpoint in MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link DestinationendpointApi.RegisterDestinationEndpointError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerDestinationEndpoint(
    request: DestinationendpointApi.RegisterDestinationEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    RegisterDestinationEndpointResponse,
    DestinationendpointApi.RegisterDestinationEndpointError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/destinationEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DestinationEndpointRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerDestinationEndpointResponseSchema },
        errorFactory: DestinationendpointApi.RegisterDestinationEndpointError,
      },
      options,
    );
  }

  /**
   * Update Destination Endpoint
   *
   * @remarks
   * Updates the configuration of a destination endpoint.
   *
   * @returns Success
   *
   * @throws {@link DestinationendpointApi.UpdateDestinationEndpointError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDestinationEndpoint(
    request: DestinationendpointApi.UpdateDestinationEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDestinationEndpointResponse, DestinationendpointApi.UpdateDestinationEndpointError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/destinationEndpoint/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DestinationEndpointRequestUpdateDestinationEndpointSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDestinationEndpointResponseSchema },
        errorFactory: DestinationendpointApi.UpdateDestinationEndpointError,
      },
      options,
    );
  }
}

export namespace DestinationendpointApi {
  export type BatchGetDestinationEndpointRequest = {
    /**
     * The Amazon Resource Names (ARNs) of one or more destination endpoints to retrieve. You can
     * specify from 1 to 20 ARNs.
     */
    arns: string[];
  };

  export class BatchGetDestinationEndpointApiError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetDestinationEndpointApiError> = [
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

  export type DeregisterDestinationEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the destination endpoint to deregister. */
    arn: string;
  };

  export class DeregisterDestinationEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterDestinationEndpointError> = [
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

  export type GetDestinationEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the destination endpoint to retrieve. */
    arn: string;
  };

  export class GetDestinationEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDestinationEndpointError> = [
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

  export type ListDestinationEndpointsRequest = {
    /**
     * The maximum number of results to return in a single request. The valid range is 1 to 100. If
     * you don't specify a value, the service returns up to 100 results.
     */
    maxResults?: number;
    /**
     * The token that identifies the next page of results to return. Use the token that a previous
     * request returned.
     */
    nextToken?: string;
    body?: V1DestinationEndpointsRequest;
  };

  export class ListDestinationEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDestinationEndpointsError> = [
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

  export type RegisterDestinationEndpointRequest = {
    body?: V1DestinationEndpointRequest;
  };

  export class RegisterDestinationEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<
          "destinationEndpointServiceQuotaExceededException",
          DestinationEndpointServiceQuotaExceededException
        >
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterDestinationEndpointError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 420,
        kind: "destinationEndpointServiceQuotaExceededException",
        decode: { kind: "json", schema: destinationEndpointServiceQuotaExceededExceptionSchema },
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

  export type UpdateDestinationEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the destination endpoint to update. */
    arn: string;
    body?: V1DestinationEndpointRequestUpdateDestinationEndpoint;
  };

  export class UpdateDestinationEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDestinationEndpointError> = [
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
