import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  grantFlowEntitlementsResponseSchema,
  type GrantFlowEntitlementsResponse,
} from "../models/grant-flow-entitlements-response.js";
import {
  grantFlowEntitlements420ExceptionSchema,
  type GrantFlowEntitlements420Exception,
} from "../models/grant-flow-entitlements420-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listEntitlementsResponseSchema,
  type ListEntitlementsResponse,
} from "../models/list-entitlements-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  revokeFlowEntitlementResponseSchema,
  type RevokeFlowEntitlementResponse,
} from "../models/revoke-flow-entitlement-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateFlowEntitlementResponseSchema,
  type UpdateFlowEntitlementResponse,
} from "../models/update-flow-entitlement-response.js";
import {
  v1FlowsEntitlementsRequestUpdateFlowEntitlementSchema,
  type V1FlowsEntitlementsRequestUpdateFlowEntitlement,
} from "../models/v1-flows-entitlements-request-update-flow-entitlement.js";
import {
  v1FlowsEntitlementsRequestSchema,
  type V1FlowsEntitlementsRequest,
} from "../models/v1-flows-entitlements-request.js";
import type { Servers } from "../servers.js";

export class Entitlements {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Grant Flow Entitlements
   *
   * @remarks
   * Grants entitlements to an existing flow.
   *
   * @returns Success
   *
   * @throws {@link Entitlements.GrantFlowEntitlementsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  grantFlowEntitlements(
    request: Entitlements.GrantFlowEntitlementsRequest,
    options?: RequestOptions,
  ): ApiPromise<GrantFlowEntitlementsResponse, Entitlements.GrantFlowEntitlementsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/entitlements"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsEntitlementsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: grantFlowEntitlementsResponseSchema },
        errorFactory: Entitlements.GrantFlowEntitlementsError,
      },
      options,
    );
  }

  /**
   * List Entitlements
   *
   * @remarks
   * Displays a list of all entitlements that have been granted to this account. This request
   * returns 20 results per page.
   *
   * @returns Success
   *
   * @throws {@link Entitlements.ListEntitlementsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEntitlements(
    request: Entitlements.ListEntitlementsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEntitlementsResponse, Entitlements.ListEntitlementsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/entitlements"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEntitlementsResponseSchema },
        errorFactory: Entitlements.ListEntitlementsError,
      },
      options,
    );
  }

  /**
   * Revoke Flow Entitlement
   *
   * @remarks
   * Revokes an entitlement from a flow. Once an entitlement is revoked, the content becomes
   * unavailable to the subscriber and the associated output is removed.
   *
   * @returns Success
   *
   * @throws {@link Entitlements.RevokeFlowEntitlementError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  revokeFlowEntitlement(
    request: Entitlements.RevokeFlowEntitlementRequest,
    options?: RequestOptions,
  ): ApiPromise<RevokeFlowEntitlementResponse, Entitlements.RevokeFlowEntitlementError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/entitlements/{EntitlementArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "EntitlementArn", value: request.entitlementArn, schema: s.string() },
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: revokeFlowEntitlementResponseSchema },
        errorFactory: Entitlements.RevokeFlowEntitlementError,
      },
      options,
    );
  }

  /**
   * Update Flow Entitlement
   *
   * @remarks
   * Updates an entitlement. You can change an entitlement's description, subscribers, and
   * encryption. If you change the subscribers, the service will remove the outputs that are are
   * used by the subscribers that are removed.
   *
   * @returns Success
   *
   * @throws {@link Entitlements.UpdateFlowEntitlementError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowEntitlement(
    request: Entitlements.UpdateFlowEntitlementRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowEntitlementResponse, Entitlements.UpdateFlowEntitlementError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/entitlements/{EntitlementArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "EntitlementArn", value: request.entitlementArn, schema: s.string() },
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsEntitlementsRequestUpdateFlowEntitlementSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowEntitlementResponseSchema },
        errorFactory: Entitlements.UpdateFlowEntitlementError,
      },
      options,
    );
  }
}

export namespace Entitlements {
  export type GrantFlowEntitlementsRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to grant entitlements on. */
    flowArn: string;
    body?: V1FlowsEntitlementsRequest;
  };

  export class GrantFlowEntitlementsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"grantFlowEntitlements420Exception", GrantFlowEntitlements420Exception>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GrantFlowEntitlementsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 420,
        kind: "grantFlowEntitlements420Exception",
        decode: { kind: "json", schema: grantFlowEntitlements420ExceptionSchema },
      },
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

  export type ListEntitlementsRequest = {
    /**
     * The maximum number of results to return per API request. For example, you submit a
     * ListEntitlements request with set at 5. Although 20 items match your request, the service
     * returns no more than the first 5 items. (The service also returns a NextToken value that you
     * can use to fetch the next batch of results.) The service might return fewer results than the
     * MaxResults value. If MaxResults is not included in the request, the service defaults to
     * pagination with a maximum of 20 results per page.
     */
    maxResults?: number;
    /**
     * The token that identifies the batch of results that you want to see. For example, you submit
     * a ListEntitlements request with MaxResults set at 5. The service returns the first batch of
     * results (up to 5) and a NextToken value. To see the next batch of results, you can submit the
     * ListEntitlements request a second time and specify the NextToken value.
     */
    nextToken?: string;
  };

  export class ListEntitlementsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntitlementsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type RevokeFlowEntitlementRequest = {
    /** The Amazon Resource Name (ARN) of the entitlement that you want to revoke. */
    entitlementArn: string;
    /** The flow that you want to revoke an entitlement from. */
    flowArn: string;
  };

  export class RevokeFlowEntitlementError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeFlowEntitlementError> = [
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

  export type UpdateFlowEntitlementRequest = {
    /** The Amazon Resource Name (ARN) of the entitlement that you want to update. */
    entitlementArn: string;
    /** The ARN of the flow that is associated with the entitlement that you want to update. */
    flowArn: string;
    body?: V1FlowsEntitlementsRequestUpdateFlowEntitlement;
  };

  export class UpdateFlowEntitlementError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowEntitlementError> = [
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
