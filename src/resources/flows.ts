import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addFlowMediaStreamsResponseSchema,
  type AddFlowMediaStreamsResponse,
} from "../models/add-flow-media-streams-response.js";
import {
  addFlowOutputsResponseSchema,
  type AddFlowOutputsResponse,
} from "../models/add-flow-outputs-response.js";
import {
  addFlowOutputs420ExceptionSchema,
  type AddFlowOutputs420Exception,
} from "../models/add-flow-outputs420-exception.js";
import {
  addFlowSourcesResponseSchema,
  type AddFlowSourcesResponse,
} from "../models/add-flow-sources-response.js";
import {
  addFlowVpcInterfacesResponseSchema,
  type AddFlowVpcInterfacesResponse,
} from "../models/add-flow-vpc-interfaces-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { createFlowResponseSchema, type CreateFlowResponse } from "../models/create-flow-response.js";
import {
  createFlow420ExceptionSchema,
  type CreateFlow420Exception,
} from "../models/create-flow420-exception.js";
import { deleteFlowResponseSchema, type DeleteFlowResponse } from "../models/delete-flow-response.js";
import { describeFlowResponseSchema, type DescribeFlowResponse } from "../models/describe-flow-response.js";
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
import { listFlowsResponseSchema, type ListFlowsResponse } from "../models/list-flows-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  removeFlowMediaStreamResponseSchema,
  type RemoveFlowMediaStreamResponse,
} from "../models/remove-flow-media-stream-response.js";
import {
  removeFlowOutputResponseSchema,
  type RemoveFlowOutputResponse,
} from "../models/remove-flow-output-response.js";
import {
  removeFlowSourceResponseSchema,
  type RemoveFlowSourceResponse,
} from "../models/remove-flow-source-response.js";
import {
  removeFlowVpcInterfaceResponseSchema,
  type RemoveFlowVpcInterfaceResponse,
} from "../models/remove-flow-vpc-interface-response.js";
import {
  revokeFlowEntitlementResponseSchema,
  type RevokeFlowEntitlementResponse,
} from "../models/revoke-flow-entitlement-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { startFlowResponseSchema, type StartFlowResponse } from "../models/start-flow-response.js";
import { stopFlowResponseSchema, type StopFlowResponse } from "../models/stop-flow-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateFlowEntitlementResponseSchema,
  type UpdateFlowEntitlementResponse,
} from "../models/update-flow-entitlement-response.js";
import {
  updateFlowMediaStreamResponseSchema,
  type UpdateFlowMediaStreamResponse,
} from "../models/update-flow-media-stream-response.js";
import {
  updateFlowOutputResponseSchema,
  type UpdateFlowOutputResponse,
} from "../models/update-flow-output-response.js";
import { updateFlowResponseSchema, type UpdateFlowResponse } from "../models/update-flow-response.js";
import {
  updateFlowSourceResponseSchema,
  type UpdateFlowSourceResponse,
} from "../models/update-flow-source-response.js";
import {
  v1FlowsEntitlementsRequestUpdateFlowEntitlementSchema,
  type V1FlowsEntitlementsRequestUpdateFlowEntitlement,
} from "../models/v1-flows-entitlements-request-update-flow-entitlement.js";
import {
  v1FlowsEntitlementsRequestSchema,
  type V1FlowsEntitlementsRequest,
} from "../models/v1-flows-entitlements-request.js";
import {
  v1FlowsMediaStreamsRequestUpdateFlowMediaStreamSchema,
  type V1FlowsMediaStreamsRequestUpdateFlowMediaStream,
} from "../models/v1-flows-media-streams-request-update-flow-media-stream.js";
import {
  v1FlowsMediaStreamsRequestSchema,
  type V1FlowsMediaStreamsRequest,
} from "../models/v1-flows-media-streams-request.js";
import {
  v1FlowsOutputsRequestUpdateFlowOutputSchema,
  type V1FlowsOutputsRequestUpdateFlowOutput,
} from "../models/v1-flows-outputs-request-update-flow-output.js";
import {
  v1FlowsOutputsRequestSchema,
  type V1FlowsOutputsRequest,
} from "../models/v1-flows-outputs-request.js";
import {
  v1FlowsRequestUpdateFlowSchema,
  type V1FlowsRequestUpdateFlow,
} from "../models/v1-flows-request-update-flow.js";
import { v1FlowsRequestSchema, type V1FlowsRequest } from "../models/v1-flows-request.js";
import {
  v1FlowsSourceRequestUpdateFlowSourceSchema,
  type V1FlowsSourceRequestUpdateFlowSource,
} from "../models/v1-flows-source-request-update-flow-source.js";
import { v1FlowsSourceRequestSchema, type V1FlowsSourceRequest } from "../models/v1-flows-source-request.js";
import {
  v1FlowsVpcInterfacesRequestSchema,
  type V1FlowsVpcInterfacesRequest,
} from "../models/v1-flows-vpc-interfaces-request.js";
import type { Servers } from "../servers.js";

export class Flows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Flow Media Streams
   *
   * @remarks
   * Adds media streams to an existing flow. After you add a media stream to a flow, you can
   * associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol.
   *
   * @returns Success
   *
   * @throws {@link Flows.AddFlowMediaStreamsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowMediaStreams(
    request: Flows.AddFlowMediaStreamsRequest,
    options?: RequestOptions,
  ): ApiPromise<AddFlowMediaStreamsResponse, Flows.AddFlowMediaStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/mediaStreams"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsMediaStreamsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addFlowMediaStreamsResponseSchema },
        errorFactory: Flows.AddFlowMediaStreamsError,
      },
      options,
    );
  }

  /**
   * Add Flow Outputs
   *
   * @remarks
   * Adds outputs to an existing flow. You can create up to 50 outputs per flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.AddFlowOutputsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowOutputs(
    request: Flows.AddFlowOutputsRequest,
    options?: RequestOptions,
  ): ApiPromise<AddFlowOutputsResponse, Flows.AddFlowOutputsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/outputs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsOutputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addFlowOutputsResponseSchema },
        errorFactory: Flows.AddFlowOutputsError,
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
   * @throws {@link Flows.AddFlowSourcesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowSources(
    request: Flows.AddFlowSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<AddFlowSourcesResponse, Flows.AddFlowSourcesError> {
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
        errorFactory: Flows.AddFlowSourcesError,
      },
      options,
    );
  }

  /**
   * Add Flow Vpc Interfaces
   *
   * @remarks
   * Adds VPC interfaces to a flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.AddFlowVpcInterfacesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowVpcInterfaces(
    request: Flows.AddFlowVpcInterfacesRequest,
    options?: RequestOptions,
  ): ApiPromise<AddFlowVpcInterfacesResponse, Flows.AddFlowVpcInterfacesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/vpcInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsVpcInterfacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addFlowVpcInterfacesResponseSchema },
        errorFactory: Flows.AddFlowVpcInterfacesError,
      },
      options,
    );
  }

  /**
   * Create Flow
   *
   * @remarks
   * Creates a new flow. The request must include one source. The request optionally can include
   * outputs (up to 50) and entitlements (up to 50).
   *
   * @returns Success
   *
   * @throws {@link Flows.CreateFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFlow(
    request: Flows.CreateFlowRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateFlowResponse, Flows.CreateFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => v1FlowsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createFlowResponseSchema },
        errorFactory: Flows.CreateFlowError,
      },
      options,
    );
  }

  /**
   * Delete Flow
   *
   * @remarks
   * Deletes a flow. Before you can delete a flow, you must stop the flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.DeleteFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFlow(
    request: Flows.DeleteFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteFlowResponse, Flows.DeleteFlowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteFlowResponseSchema },
        errorFactory: Flows.DeleteFlowError,
      },
      options,
    );
  }

  /**
   * Describe Flow
   *
   * @remarks
   * Displays the details of a flow. The response includes the flow Amazon Resource Name (ARN),
   * name, and Availability Zone, as well as details about the source, outputs, and entitlements.
   *
   * @returns Success
   *
   * @throws {@link Flows.DescribeFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFlow(
    request: Flows.DescribeFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeFlowResponse, Flows.DescribeFlowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeFlowResponseSchema },
        errorFactory: Flows.DescribeFlowError,
      },
      options,
    );
  }

  /**
   * Grant Flow Entitlements
   *
   * @remarks
   * Grants entitlements to an existing flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.GrantFlowEntitlements2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  grantFlowEntitlements2(
    request: Flows.GrantFlowEntitlements2Request,
    options?: RequestOptions,
  ): ApiPromise<GrantFlowEntitlementsResponse, Flows.GrantFlowEntitlements2Error> {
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
        errorFactory: Flows.GrantFlowEntitlements2Error,
      },
      options,
    );
  }

  /**
   * List Flows
   *
   * @remarks
   * Displays a list of flows that are associated with this account. This request returns a
   * paginated result.
   *
   * @returns Success
   *
   * @throws {@link Flows.ListFlowsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFlows(
    request: Flows.ListFlowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListFlowsResponse, Flows.ListFlowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/flows"),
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
        success: { kind: "json", schema: listFlowsResponseSchema },
        errorFactory: Flows.ListFlowsError,
      },
      options,
    );
  }

  /**
   * Remove Flow Media Stream
   *
   * @remarks
   * Removes a media stream from a flow. This action is only available if the media stream is not
   * associated with a source or output.
   *
   * @returns Success
   *
   * @throws {@link Flows.RemoveFlowMediaStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowMediaStream(
    request: Flows.RemoveFlowMediaStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowMediaStreamResponse, Flows.RemoveFlowMediaStreamError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/mediaStreams/{MediaStreamName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "MediaStreamName", value: request.mediaStreamName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeFlowMediaStreamResponseSchema },
        errorFactory: Flows.RemoveFlowMediaStreamError,
      },
      options,
    );
  }

  /**
   * Remove Flow Output
   *
   * @remarks
   * Removes an output from an existing flow. This request can be made only on an output that does
   * not have an entitlement associated with it. If the output has an entitlement, you must revoke
   * the entitlement instead. When an entitlement is revoked from a flow, the service automatically
   * removes the associated output.
   *
   * @returns Success
   *
   * @throws {@link Flows.RemoveFlowOutputError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowOutput(
    request: Flows.RemoveFlowOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowOutputResponse, Flows.RemoveFlowOutputError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/outputs/{OutputArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "OutputArn", value: request.outputArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeFlowOutputResponseSchema },
        errorFactory: Flows.RemoveFlowOutputError,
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
   * @throws {@link Flows.RemoveFlowSourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowSource(
    request: Flows.RemoveFlowSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowSourceResponse, Flows.RemoveFlowSourceError> {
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
        errorFactory: Flows.RemoveFlowSourceError,
      },
      options,
    );
  }

  /**
   * Remove Flow Vpc Interface
   *
   * @remarks
   * Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface
   * that does not have a Source or Output associated with it. If the VPC interface is referenced by
   * a Source or Output, you must first delete or update the Source or Output to no longer reference
   * the VPC interface.
   *
   * @returns Success
   *
   * @throws {@link Flows.RemoveFlowVpcInterfaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowVpcInterface(
    request: Flows.RemoveFlowVpcInterfaceRequest,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowVpcInterfaceResponse, Flows.RemoveFlowVpcInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/vpcInterfaces/{VpcInterfaceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "VpcInterfaceName", value: request.vpcInterfaceName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeFlowVpcInterfaceResponseSchema },
        errorFactory: Flows.RemoveFlowVpcInterfaceError,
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
   * @throws {@link Flows.RevokeFlowEntitlement2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  revokeFlowEntitlement2(
    request: Flows.RevokeFlowEntitlement2Request,
    options?: RequestOptions,
  ): ApiPromise<RevokeFlowEntitlementResponse, Flows.RevokeFlowEntitlement2Error> {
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
        errorFactory: Flows.RevokeFlowEntitlement2Error,
      },
      options,
    );
  }

  /**
   * Start Flow
   *
   * @remarks
   * Starts a flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.StartFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startFlow(
    request: Flows.StartFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<StartFlowResponse, Flows.StartFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/start/{FlowArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startFlowResponseSchema },
        errorFactory: Flows.StartFlowError,
      },
      options,
    );
  }

  /**
   * Stop Flow
   *
   * @remarks
   * Stops a flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.StopFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopFlow(
    request: Flows.StopFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<StopFlowResponse, Flows.StopFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/stop/{FlowArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopFlowResponseSchema },
        errorFactory: Flows.StopFlowError,
      },
      options,
    );
  }

  /**
   * Update Flow
   *
   * @remarks
   * Updates an existing flow. Because UpdateFlowSources and UpdateFlow are separate operations, you
   * can't change both the source type AND the flow size in a single request. If you have a MEDIUM
   * flow and you want to change the flow source to NDI®: First, use the UpdateFlow operation to
   * upgrade the flow size to LARGE. After that, you can then use the UpdateFlowSource operation to
   * configure the NDI source. If you're switching from an NDI source to a transport stream (TS)
   * source and want to downgrade the flow size: First, use the UpdateFlowSource operation to change
   * the flow source type. After that, you can then use the UpdateFlow operation to downgrade the
   * flow size to MEDIUM.
   *
   * @returns Success
   *
   * @throws {@link Flows.UpdateFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlow(
    request: Flows.UpdateFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowResponse, Flows.UpdateFlowError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsRequestUpdateFlowSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowResponseSchema },
        errorFactory: Flows.UpdateFlowError,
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
   * @throws {@link Flows.UpdateFlowEntitlement2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowEntitlement2(
    request: Flows.UpdateFlowEntitlement2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowEntitlementResponse, Flows.UpdateFlowEntitlement2Error> {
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
        errorFactory: Flows.UpdateFlowEntitlement2Error,
      },
      options,
    );
  }

  /**
   * Update Flow Media Stream
   *
   * @remarks
   * Updates an existing media stream.
   *
   * @returns Success
   *
   * @throws {@link Flows.UpdateFlowMediaStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowMediaStream(
    request: Flows.UpdateFlowMediaStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowMediaStreamResponse, Flows.UpdateFlowMediaStreamError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/mediaStreams/{MediaStreamName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "MediaStreamName", value: request.mediaStreamName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsMediaStreamsRequestUpdateFlowMediaStreamSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowMediaStreamResponseSchema },
        errorFactory: Flows.UpdateFlowMediaStreamError,
      },
      options,
    );
  }

  /**
   * Update Flow Output
   *
   * @remarks
   * Updates an existing flow output.
   *
   * @returns Success
   *
   * @throws {@link Flows.UpdateFlowOutputError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowOutput(
    request: Flows.UpdateFlowOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowOutputResponse, Flows.UpdateFlowOutputError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/outputs/{OutputArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "OutputArn", value: request.outputArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsOutputsRequestUpdateFlowOutputSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowOutputResponseSchema },
        errorFactory: Flows.UpdateFlowOutputError,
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
   * @throws {@link Flows.UpdateFlowSourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowSource(
    request: Flows.UpdateFlowSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowSourceResponse, Flows.UpdateFlowSourceError> {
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
        errorFactory: Flows.UpdateFlowSourceError,
      },
      options,
    );
  }
}

export namespace Flows {
  export type AddFlowMediaStreamsRequest = {
    /** The Amazon Resource Name (ARN) of the flow. */
    flowArn: string;
    body?: V1FlowsMediaStreamsRequest;
  };

  export class AddFlowMediaStreamsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowMediaStreamsError> = [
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

  export type AddFlowOutputsRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to add outputs to. */
    flowArn: string;
    body?: V1FlowsOutputsRequest;
  };

  export class AddFlowOutputsError extends ApiError {
    declare readonly payload:
      | Declared<"addFlowOutputs420Exception", AddFlowOutputs420Exception>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowOutputsError> = [
      {
        on: 420,
        kind: "addFlowOutputs420Exception",
        decode: { kind: "json", schema: addFlowOutputs420ExceptionSchema },
      },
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

  export type AddFlowSourcesRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to update. */
    flowArn: string;
    body?: V1FlowsSourceRequest;
  };

  export class AddFlowSourcesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowSourcesError> = [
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

  export type AddFlowVpcInterfacesRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to update. */
    flowArn: string;
    body?: V1FlowsVpcInterfacesRequest;
  };

  export class AddFlowVpcInterfacesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowVpcInterfacesError> = [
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

  export type CreateFlowRequest = {
    body?: V1FlowsRequest;
  };

  export class CreateFlowError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"createFlow420Exception", CreateFlow420Exception>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFlowError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 420,
        kind: "createFlow420Exception",
        decode: { kind: "json", schema: createFlow420ExceptionSchema },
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

  export type DeleteFlowRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to delete. */
    flowArn: string;
  };

  export class DeleteFlowError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFlowError> = [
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

  export type DescribeFlowRequest = {
    /** The ARN of the flow that you want to describe. */
    flowArn: string;
  };

  export class DescribeFlowError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFlowError> = [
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

  export type GrantFlowEntitlements2Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to grant entitlements on. */
    flowArn: string;
    body?: V1FlowsEntitlementsRequest;
  };

  export class GrantFlowEntitlements2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"grantFlowEntitlements420Exception", GrantFlowEntitlements420Exception>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GrantFlowEntitlements2Error> = [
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

  export type ListFlowsRequest = {
    /**
     * The maximum number of results to return per API request. For example, you submit a ListFlows
     * request with MaxResults set at 5. Although 20 items match your request, the service returns
     * no more than the first 5 items. (The service also returns a NextToken value that you can use
     * to fetch the next batch of results.) The service might return fewer results than the
     * MaxResults value. If MaxResults is not included in the request, the service defaults to
     * pagination with a maximum of 10 results per page.
     */
    maxResults?: number;
    /**
     * The token that identifies the batch of results that you want to see. For example, you submit
     * a ListFlows request with MaxResults set at 5. The service returns the first batch of results
     * (up to 5) and a NextToken value. To see the next batch of results, you can submit the
     * ListFlows request a second time and specify the NextToken value.
     */
    nextToken?: string;
  };

  export class ListFlowsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowsError> = [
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

  export type RemoveFlowMediaStreamRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to update. */
    flowArn: string;
    /** The name of the media stream that you want to remove. */
    mediaStreamName: string;
  };

  export class RemoveFlowMediaStreamError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowMediaStreamError> = [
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

  export type RemoveFlowOutputRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to remove an output from. */
    flowArn: string;
    /** The ARN of the output that you want to remove. */
    outputArn: string;
  };

  export class RemoveFlowOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowOutputError> = [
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

  export type RemoveFlowSourceRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to remove a source from. */
    flowArn: string;
    /** The ARN of the source that you want to remove. */
    sourceArn: string;
  };

  export class RemoveFlowSourceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowSourceError> = [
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

  export type RemoveFlowVpcInterfaceRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to remove a VPC interface from. */
    flowArn: string;
    /** The name of the VPC interface that you want to remove. */
    vpcInterfaceName: string;
  };

  export class RemoveFlowVpcInterfaceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowVpcInterfaceError> = [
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

  export type RevokeFlowEntitlement2Request = {
    /** The Amazon Resource Name (ARN) of the entitlement that you want to revoke. */
    entitlementArn: string;
    /** The flow that you want to revoke an entitlement from. */
    flowArn: string;
  };

  export class RevokeFlowEntitlement2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeFlowEntitlement2Error> = [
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

  export type StartFlowRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to start. */
    flowArn: string;
  };

  export class StartFlowError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartFlowError> = [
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

  export type StopFlowRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to stop. */
    flowArn: string;
  };

  export class StopFlowError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopFlowError> = [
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

  export type UpdateFlowRequest = {
    /** The Amazon Resource Name (ARN) of the flow that you want to update. */
    flowArn: string;
    body?: V1FlowsRequestUpdateFlow;
  };

  export class UpdateFlowError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowError> = [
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

  export type UpdateFlowEntitlement2Request = {
    /** The Amazon Resource Name (ARN) of the entitlement that you want to update. */
    entitlementArn: string;
    /** The ARN of the flow that is associated with the entitlement that you want to update. */
    flowArn: string;
    body?: V1FlowsEntitlementsRequestUpdateFlowEntitlement;
  };

  export class UpdateFlowEntitlement2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowEntitlement2Error> = [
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

  export type UpdateFlowMediaStreamRequest = {
    /**
     * The Amazon Resource Name (ARN) of the flow that is associated with the media stream that you
     * updated.
     */
    flowArn: string;
    /** The media stream that you updated. */
    mediaStreamName: string;
    body?: V1FlowsMediaStreamsRequestUpdateFlowMediaStream;
  };

  export class UpdateFlowMediaStreamError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowMediaStreamError> = [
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

  export type UpdateFlowOutputRequest = {
    /**
     * The Amazon Resource Name (ARN) of the flow that is associated with the output that you want
     * to update.
     */
    flowArn: string;
    /** The ARN of the output that you want to update. */
    outputArn: string;
    body?: V1FlowsOutputsRequestUpdateFlowOutput;
  };

  export class UpdateFlowOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowOutputError> = [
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

  export type UpdateFlowSourceRequest = {
    /** The ARN of the flow that you want to update. */
    flowArn: string;
    /** The ARN of the source that you want to update. */
    sourceArn: string;
    body?: V1FlowsSourceRequestUpdateFlowSource;
  };

  export class UpdateFlowSourceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowSourceError> = [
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
