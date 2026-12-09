<!-- Generated file — do not edit; regenerated with the SDK. -->

# Flows — operations

Accessor: `client.flows` · Source: `src/resources/flows.ts` · 21 operations · Request and error types: namespace `Flows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addFlowMediaStreams

- **Signature**: `addFlowMediaStreams(request: Flows.AddFlowMediaStreamsRequest, options?: RequestOptions): ApiPromise<AddFlowMediaStreamsResponse, Flows.AddFlowMediaStreamsError>`
- **Wire**: `POST /v1/flows/{FlowArn}/mediaStreams`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowMediaStreamsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.AddFlowMediaStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.AddFlowMediaStreamsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsMediaStreamsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsMediaStreamsRequest` | `v1FlowsMediaStreamsRequestSchema` | `src/models/v1-flows-media-streams-request.ts` |
| `AddFlowMediaStreamsResponse` | `addFlowMediaStreamsResponseSchema` | `src/models/add-flow-media-streams-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### addFlowOutputs

- **Signature**: `addFlowOutputs(request: Flows.AddFlowOutputsRequest, options?: RequestOptions): ApiPromise<AddFlowOutputsResponse, Flows.AddFlowOutputsError>`
- **Wire**: `POST /v1/flows/{FlowArn}/outputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowOutputsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.AddFlowOutputsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"addFlowOutputs420Exception"` [420] `AddFlowOutputs420Exception` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.AddFlowOutputsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsOutputsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsOutputsRequest` | `v1FlowsOutputsRequestSchema` | `src/models/v1-flows-outputs-request.ts` |
| `AddFlowOutputsResponse` | `addFlowOutputsResponseSchema` | `src/models/add-flow-outputs-response.ts` |
| `AddFlowOutputs420Exception` | `addFlowOutputs420ExceptionSchema` | `src/models/add-flow-outputs420-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### addFlowSources

- **Signature**: `addFlowSources(request: Flows.AddFlowSourcesRequest, options?: RequestOptions): ApiPromise<AddFlowSourcesResponse, Flows.AddFlowSourcesError>`
- **Wire**: `POST /v1/flows/{FlowArn}/source`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowSourcesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.AddFlowSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.AddFlowSourcesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsSourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsSourceRequest` | `v1FlowsSourceRequestSchema` | `src/models/v1-flows-source-request.ts` |
| `AddFlowSourcesResponse` | `addFlowSourcesResponseSchema` | `src/models/add-flow-sources-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### addFlowVpcInterfaces

- **Signature**: `addFlowVpcInterfaces(request: Flows.AddFlowVpcInterfacesRequest, options?: RequestOptions): ApiPromise<AddFlowVpcInterfacesResponse, Flows.AddFlowVpcInterfacesError>`
- **Wire**: `POST /v1/flows/{FlowArn}/vpcInterfaces`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowVpcInterfacesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.AddFlowVpcInterfacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.AddFlowVpcInterfacesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsVpcInterfacesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsVpcInterfacesRequest` | `v1FlowsVpcInterfacesRequestSchema` | `src/models/v1-flows-vpc-interfaces-request.ts` |
| `AddFlowVpcInterfacesResponse` | `addFlowVpcInterfacesResponseSchema` | `src/models/add-flow-vpc-interfaces-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createFlow

- **Signature**: `createFlow(request?: Flows.CreateFlowRequest, options?: RequestOptions): ApiPromise<CreateFlowResponse, Flows.CreateFlowError>`
- **Wire**: `POST /v1/flows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFlowResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.CreateFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"createFlow420Exception"` [420] `CreateFlow420Exception` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.CreateFlowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1FlowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsRequest` | `v1FlowsRequestSchema` | `src/models/v1-flows-request.ts` |
| `CreateFlowResponse` | `createFlowResponseSchema` | `src/models/create-flow-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `CreateFlow420Exception` | `createFlow420ExceptionSchema` | `src/models/create-flow420-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteFlow

- **Signature**: `deleteFlow(request: Flows.DeleteFlowRequest, options?: RequestOptions): ApiPromise<DeleteFlowResponse, Flows.DeleteFlowError>`
- **Wire**: `DELETE /v1/flows/{FlowArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteFlowResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.DeleteFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.DeleteFlowRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteFlowResponse` | `deleteFlowResponseSchema` | `src/models/delete-flow-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeFlow

- **Signature**: `describeFlow(request: Flows.DescribeFlowRequest, options?: RequestOptions): ApiPromise<DescribeFlowResponse, Flows.DescribeFlowError>`
- **Wire**: `GET /v1/flows/{FlowArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeFlowResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.DescribeFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.DescribeFlowRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeFlowResponse` | `describeFlowResponseSchema` | `src/models/describe-flow-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### grantFlowEntitlements2

- **Signature**: `grantFlowEntitlements2(request: Flows.GrantFlowEntitlements2Request, options?: RequestOptions): ApiPromise<GrantFlowEntitlementsResponse, Flows.GrantFlowEntitlements2Error>`
- **Wire**: `POST /v1/flows/{FlowArn}/entitlements`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GrantFlowEntitlementsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.GrantFlowEntitlements2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"grantFlowEntitlements420Exception"` [420] `GrantFlowEntitlements420Exception` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.GrantFlowEntitlements2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsEntitlementsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsEntitlementsRequest` | `v1FlowsEntitlementsRequestSchema` | `src/models/v1-flows-entitlements-request.ts` |
| `GrantFlowEntitlementsResponse` | `grantFlowEntitlementsResponseSchema` | `src/models/grant-flow-entitlements-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GrantFlowEntitlements420Exception` | `grantFlowEntitlements420ExceptionSchema` | `src/models/grant-flow-entitlements420-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listFlows

- **Signature**: `listFlows(request?: Flows.ListFlowsRequest, options?: RequestOptions): ApiPromise<ListFlowsResponse, Flows.ListFlowsError>`
- **Wire**: `GET /v1/flows`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFlowsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.ListFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.ListFlowsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFlowsResponse` | `listFlowsResponseSchema` | `src/models/list-flows-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### removeFlowMediaStream

- **Signature**: `removeFlowMediaStream(request: Flows.RemoveFlowMediaStreamRequest, options?: RequestOptions): ApiPromise<RemoveFlowMediaStreamResponse, Flows.RemoveFlowMediaStreamError>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/mediaStreams/{MediaStreamName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowMediaStreamResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.RemoveFlowMediaStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.RemoveFlowMediaStreamRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `mediaStreamName` | `path` | `MediaStreamName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveFlowMediaStreamResponse` | `removeFlowMediaStreamResponseSchema` | `src/models/remove-flow-media-stream-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### removeFlowOutput

- **Signature**: `removeFlowOutput(request: Flows.RemoveFlowOutputRequest, options?: RequestOptions): ApiPromise<RemoveFlowOutputResponse, Flows.RemoveFlowOutputError>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/outputs/{OutputArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.RemoveFlowOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.RemoveFlowOutputRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `outputArn` | `path` | `OutputArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveFlowOutputResponse` | `removeFlowOutputResponseSchema` | `src/models/remove-flow-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### removeFlowSource

- **Signature**: `removeFlowSource(request: Flows.RemoveFlowSourceRequest, options?: RequestOptions): ApiPromise<RemoveFlowSourceResponse, Flows.RemoveFlowSourceError>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/source/{SourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.RemoveFlowSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.RemoveFlowSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `sourceArn` | `path` | `SourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveFlowSourceResponse` | `removeFlowSourceResponseSchema` | `src/models/remove-flow-source-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### removeFlowVpcInterface

- **Signature**: `removeFlowVpcInterface(request: Flows.RemoveFlowVpcInterfaceRequest, options?: RequestOptions): ApiPromise<RemoveFlowVpcInterfaceResponse, Flows.RemoveFlowVpcInterfaceError>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/vpcInterfaces/{VpcInterfaceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowVpcInterfaceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.RemoveFlowVpcInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.RemoveFlowVpcInterfaceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `vpcInterfaceName` | `path` | `VpcInterfaceName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveFlowVpcInterfaceResponse` | `removeFlowVpcInterfaceResponseSchema` | `src/models/remove-flow-vpc-interface-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### revokeFlowEntitlement2

- **Signature**: `revokeFlowEntitlement2(request: Flows.RevokeFlowEntitlement2Request, options?: RequestOptions): ApiPromise<RevokeFlowEntitlementResponse, Flows.RevokeFlowEntitlement2Error>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/entitlements/{EntitlementArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RevokeFlowEntitlementResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.RevokeFlowEntitlement2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.RevokeFlowEntitlement2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `entitlementArn` | `path` | `EntitlementArn` | `string` | yes |
| `flowArn` | `path` | `FlowArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RevokeFlowEntitlementResponse` | `revokeFlowEntitlementResponseSchema` | `src/models/revoke-flow-entitlement-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### startFlow

- **Signature**: `startFlow(request: Flows.StartFlowRequest, options?: RequestOptions): ApiPromise<StartFlowResponse, Flows.StartFlowError>`
- **Wire**: `POST /v1/flows/start/{FlowArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartFlowResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.StartFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.StartFlowRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartFlowResponse` | `startFlowResponseSchema` | `src/models/start-flow-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### stopFlow

- **Signature**: `stopFlow(request: Flows.StopFlowRequest, options?: RequestOptions): ApiPromise<StopFlowResponse, Flows.StopFlowError>`
- **Wire**: `POST /v1/flows/stop/{FlowArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopFlowResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.StopFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.StopFlowRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopFlowResponse` | `stopFlowResponseSchema` | `src/models/stop-flow-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateFlow

- **Signature**: `updateFlow(request: Flows.UpdateFlowRequest, options?: RequestOptions): ApiPromise<UpdateFlowResponse, Flows.UpdateFlowError>`
- **Wire**: `PUT /v1/flows/{FlowArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.UpdateFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.UpdateFlowRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsRequestUpdateFlow` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsRequestUpdateFlow` | `v1FlowsRequestUpdateFlowSchema` | `src/models/v1-flows-request-update-flow.ts` |
| `UpdateFlowResponse` | `updateFlowResponseSchema` | `src/models/update-flow-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateFlowEntitlement2

- **Signature**: `updateFlowEntitlement2(request: Flows.UpdateFlowEntitlement2Request, options?: RequestOptions): ApiPromise<UpdateFlowEntitlementResponse, Flows.UpdateFlowEntitlement2Error>`
- **Wire**: `PUT /v1/flows/{FlowArn}/entitlements/{EntitlementArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowEntitlementResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.UpdateFlowEntitlement2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.UpdateFlowEntitlement2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `entitlementArn` | `path` | `EntitlementArn` | `string` | yes |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsEntitlementsRequestUpdateFlowEntitlement` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsEntitlementsRequestUpdateFlowEntitlement` | `v1FlowsEntitlementsRequestUpdateFlowEntitlementSchema` | `src/models/v1-flows-entitlements-request-update-flow-entitlement.ts` |
| `UpdateFlowEntitlementResponse` | `updateFlowEntitlementResponseSchema` | `src/models/update-flow-entitlement-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateFlowMediaStream

- **Signature**: `updateFlowMediaStream(request: Flows.UpdateFlowMediaStreamRequest, options?: RequestOptions): ApiPromise<UpdateFlowMediaStreamResponse, Flows.UpdateFlowMediaStreamError>`
- **Wire**: `PUT /v1/flows/{FlowArn}/mediaStreams/{MediaStreamName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowMediaStreamResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.UpdateFlowMediaStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.UpdateFlowMediaStreamRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `mediaStreamName` | `path` | `MediaStreamName` | `string` | yes |
| `body` | `body` | — | `V1FlowsMediaStreamsRequestUpdateFlowMediaStream` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsMediaStreamsRequestUpdateFlowMediaStream` | `v1FlowsMediaStreamsRequestUpdateFlowMediaStreamSchema` | `src/models/v1-flows-media-streams-request-update-flow-media-stream.ts` |
| `UpdateFlowMediaStreamResponse` | `updateFlowMediaStreamResponseSchema` | `src/models/update-flow-media-stream-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateFlowOutput

- **Signature**: `updateFlowOutput(request: Flows.UpdateFlowOutputRequest, options?: RequestOptions): ApiPromise<UpdateFlowOutputResponse, Flows.UpdateFlowOutputError>`
- **Wire**: `PUT /v1/flows/{FlowArn}/outputs/{OutputArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.UpdateFlowOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.UpdateFlowOutputRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `outputArn` | `path` | `OutputArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsOutputsRequestUpdateFlowOutput` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsOutputsRequestUpdateFlowOutput` | `v1FlowsOutputsRequestUpdateFlowOutputSchema` | `src/models/v1-flows-outputs-request-update-flow-output.ts` |
| `UpdateFlowOutputResponse` | `updateFlowOutputResponseSchema` | `src/models/update-flow-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateFlowSource

- **Signature**: `updateFlowSource(request: Flows.UpdateFlowSourceRequest, options?: RequestOptions): ApiPromise<UpdateFlowSourceResponse, Flows.UpdateFlowSourceError>`
- **Wire**: `PUT /v1/flows/{FlowArn}/source/{SourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Flows.UpdateFlowSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Flows.UpdateFlowSourceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `sourceArn` | `path` | `SourceArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsSourceRequestUpdateFlowSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsSourceRequestUpdateFlowSource` | `v1FlowsSourceRequestUpdateFlowSourceSchema` | `src/models/v1-flows-source-request-update-flow-source.ts` |
| `UpdateFlowSourceResponse` | `updateFlowSourceResponseSchema` | `src/models/update-flow-source-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

