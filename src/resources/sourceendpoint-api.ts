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
  batchGetSourceEndpointResponseSchema,
  type BatchGetSourceEndpointResponse,
} from "../models/batch-get-source-endpoint-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  deregisterSourceEndpointResponseSchema,
  type DeregisterSourceEndpointResponse,
} from "../models/deregister-source-endpoint-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getSourceEndpointResponseSchema,
  type GetSourceEndpointResponse,
} from "../models/get-source-endpoint-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listSourceEndpointsResponseSchema,
  type ListSourceEndpointsResponse,
} from "../models/list-source-endpoints-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  registerSourceEndpointResponseSchema,
  type RegisterSourceEndpointResponse,
} from "../models/register-source-endpoint-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  sourceEndpointServiceQuotaExceededExceptionSchema,
  type SourceEndpointServiceQuotaExceededException,
} from "../models/source-endpoint-service-quota-exceeded-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateSourceEndpointResponseSchema,
  type UpdateSourceEndpointResponse,
} from "../models/update-source-endpoint-response.js";
import {
  v1SourceEndpointRequestUpdateSourceEndpointSchema,
  type V1SourceEndpointRequestUpdateSourceEndpoint,
} from "../models/v1-source-endpoint-request-update-source-endpoint.js";
import {
  v1SourceEndpointRequestSchema,
  type V1SourceEndpointRequest,
} from "../models/v1-source-endpoint-request.js";
import {
  v1SourceEndpointsRequestSchema,
  type V1SourceEndpointsRequest,
} from "../models/v1-source-endpoints-request.js";
import type { Servers } from "../servers.js";

export class SourceendpointApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Source Endpoint
   *
   * @remarks
   * Retrieves information about multiple source endpoints in a single request.
   *
   * @returns Success
   *
   * @throws {@link SourceendpointApi.BatchGetSourceEndpoint2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetSourceEndpoint2(
    request: SourceendpointApi.BatchGetSourceEndpoint2Request,
    options?: RequestOptions,
  ): ApiPromise<BatchGetSourceEndpointResponse, SourceendpointApi.BatchGetSourceEndpoint2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sourceEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetSourceEndpointResponseSchema },
        errorFactory: SourceendpointApi.BatchGetSourceEndpoint2Error,
      },
      options,
    );
  }

  /**
   * Deregister Source Endpoint
   *
   * @remarks
   * Deregisters a source endpoint from MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link SourceendpointApi.DeregisterSourceEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterSourceEndpoint(
    request: SourceendpointApi.DeregisterSourceEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<DeregisterSourceEndpointResponse, SourceendpointApi.DeregisterSourceEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/sourceEndpoint/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deregisterSourceEndpointResponseSchema },
        errorFactory: SourceendpointApi.DeregisterSourceEndpointError,
      },
      options,
    );
  }

  /**
   * Get Source Endpoint
   *
   * @remarks
   * Retrieves information about a source endpoint.
   *
   * @returns Success
   *
   * @throws {@link SourceendpointApi.GetSourceEndpointError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSourceEndpoint(
    request: SourceendpointApi.GetSourceEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSourceEndpointResponse, SourceendpointApi.GetSourceEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sourceEndpoint/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSourceEndpointResponseSchema },
        errorFactory: SourceendpointApi.GetSourceEndpointError,
      },
      options,
    );
  }

  /**
   * List Source Endpoints
   *
   * @remarks
   * Retrieves a list of the source endpoints in your account. The results are paginated. Use the
   * NextToken value that's returned to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link SourceendpointApi.ListSourceEndpoints2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSourceEndpoints2(
    request: SourceendpointApi.ListSourceEndpoints2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListSourceEndpointsResponse, SourceendpointApi.ListSourceEndpoints2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/sourceEndpoints"),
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
          schema: s.optional(s.lazy(() => v1SourceEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSourceEndpointsResponseSchema },
        errorFactory: SourceendpointApi.ListSourceEndpoints2Error,
      },
      options,
    );
  }

  /**
   * Register Source Endpoint
   *
   * @remarks
   * Registers a new source endpoint in MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link SourceendpointApi.RegisterSourceEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerSourceEndpoint(
    request: SourceendpointApi.RegisterSourceEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterSourceEndpointResponse, SourceendpointApi.RegisterSourceEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/sourceEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SourceEndpointRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerSourceEndpointResponseSchema },
        errorFactory: SourceendpointApi.RegisterSourceEndpointError,
      },
      options,
    );
  }

  /**
   * Update Source Endpoint
   *
   * @remarks
   * Updates the configuration of a source endpoint.
   *
   * @returns Success
   *
   * @throws {@link SourceendpointApi.UpdateSourceEndpointError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSourceEndpoint(
    request: SourceendpointApi.UpdateSourceEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSourceEndpointResponse, SourceendpointApi.UpdateSourceEndpointError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/sourceEndpoint/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SourceEndpointRequestUpdateSourceEndpointSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSourceEndpointResponseSchema },
        errorFactory: SourceendpointApi.UpdateSourceEndpointError,
      },
      options,
    );
  }
}

export namespace SourceendpointApi {
  export type BatchGetSourceEndpoint2Request = {
    /**
     * The Amazon Resource Names (ARNs) of one or more source endpoints to retrieve. You can specify
     * from 1 to 20 ARNs.
     */
    arns: string[];
  };

  export class BatchGetSourceEndpoint2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetSourceEndpoint2Error> = [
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

  export type DeregisterSourceEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the source endpoint to deregister. */
    arn: string;
  };

  export class DeregisterSourceEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterSourceEndpointError> = [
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

  export type GetSourceEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the source endpoint to retrieve. */
    arn: string;
  };

  export class GetSourceEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSourceEndpointError> = [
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

  export type ListSourceEndpoints2Request = {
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
    body?: V1SourceEndpointsRequest;
  };

  export class ListSourceEndpoints2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSourceEndpoints2Error> = [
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

  export type RegisterSourceEndpointRequest = {
    body?: V1SourceEndpointRequest;
  };

  export class RegisterSourceEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"sourceEndpointServiceQuotaExceededException", SourceEndpointServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterSourceEndpointError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
        on: 420,
        kind: "sourceEndpointServiceQuotaExceededException",
        decode: { kind: "json", schema: sourceEndpointServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateSourceEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the source endpoint to update. */
    arn: string;
    body?: V1SourceEndpointRequestUpdateSourceEndpoint;
  };

  export class UpdateSourceEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSourceEndpointError> = [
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
