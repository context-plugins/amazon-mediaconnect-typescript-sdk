<!-- Generated file — do not edit; regenerated with the SDK. -->

# Bridges — operations

Accessor: `client.bridges` · Source: `src/resources/bridges.ts` · 12 operations · Request and error types: namespace `Bridges`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addBridgeOutputs

- **Signature**: `addBridgeOutputs(request: Bridges.AddBridgeOutputsRequest, options?: RequestOptions): ApiPromise<AddBridgeOutputsResponse, Bridges.AddBridgeOutputsError>`
- **Wire**: `POST /v1/bridges/{BridgeArn}/outputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddBridgeOutputsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.AddBridgeOutputsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.AddBridgeOutputsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `body` | `body` | — | `V1BridgesOutputsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BridgesOutputsRequest` | `v1BridgesOutputsRequestSchema` | `src/models/v1-bridges-outputs-request.ts` |
| `AddBridgeOutputsResponse` | `addBridgeOutputsResponseSchema` | `src/models/add-bridge-outputs-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### addBridgeSources

- **Signature**: `addBridgeSources(request: Bridges.AddBridgeSourcesRequest, options?: RequestOptions): ApiPromise<AddBridgeSourcesResponse, Bridges.AddBridgeSourcesError>`
- **Wire**: `POST /v1/bridges/{BridgeArn}/sources`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddBridgeSourcesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.AddBridgeSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.AddBridgeSourcesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `body` | `body` | — | `V1BridgesSourcesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BridgesSourcesRequest` | `v1BridgesSourcesRequestSchema` | `src/models/v1-bridges-sources-request.ts` |
| `AddBridgeSourcesResponse` | `addBridgeSourcesResponseSchema` | `src/models/add-bridge-sources-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createBridge

- **Signature**: `createBridge(request?: Bridges.CreateBridgeRequest, options?: RequestOptions): ApiPromise<CreateBridgeResponse, Bridges.CreateBridgeError>`
- **Wire**: `POST /v1/bridges`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBridgeResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.CreateBridgeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"createBridge420Exception"` [420] `CreateBridge420Exception` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.CreateBridgeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1BridgesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BridgesRequest` | `v1BridgesRequestSchema` | `src/models/v1-bridges-request.ts` |
| `CreateBridgeResponse` | `createBridgeResponseSchema` | `src/models/create-bridge-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `CreateBridge420Exception` | `createBridge420ExceptionSchema` | `src/models/create-bridge420-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteBridge

- **Signature**: `deleteBridge(request: Bridges.DeleteBridgeRequest, options?: RequestOptions): ApiPromise<DeleteBridgeResponse, Bridges.DeleteBridgeError>`
- **Wire**: `DELETE /v1/bridges/{BridgeArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteBridgeResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.DeleteBridgeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.DeleteBridgeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteBridgeResponse` | `deleteBridgeResponseSchema` | `src/models/delete-bridge-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeBridge

- **Signature**: `describeBridge(request: Bridges.DescribeBridgeRequest, options?: RequestOptions): ApiPromise<DescribeBridgeResponse, Bridges.DescribeBridgeError>`
- **Wire**: `GET /v1/bridges/{BridgeArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeBridgeResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.DescribeBridgeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.DescribeBridgeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeBridgeResponse` | `describeBridgeResponseSchema` | `src/models/describe-bridge-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listBridges

- **Signature**: `listBridges(request?: Bridges.ListBridgesRequest, options?: RequestOptions): ApiPromise<ListBridgesResponse, Bridges.ListBridgesError>`
- **Wire**: `GET /v1/bridges`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBridgesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.ListBridgesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.ListBridgesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `filterArn` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBridgesResponse` | `listBridgesResponseSchema` | `src/models/list-bridges-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### removeBridgeOutput

- **Signature**: `removeBridgeOutput(request: Bridges.RemoveBridgeOutputRequest, options?: RequestOptions): ApiPromise<RemoveBridgeOutputResponse, Bridges.RemoveBridgeOutputError>`
- **Wire**: `DELETE /v1/bridges/{BridgeArn}/outputs/{OutputName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveBridgeOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.RemoveBridgeOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.RemoveBridgeOutputRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `outputName` | `path` | `OutputName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveBridgeOutputResponse` | `removeBridgeOutputResponseSchema` | `src/models/remove-bridge-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### removeBridgeSource

- **Signature**: `removeBridgeSource(request: Bridges.RemoveBridgeSourceRequest, options?: RequestOptions): ApiPromise<RemoveBridgeSourceResponse, Bridges.RemoveBridgeSourceError>`
- **Wire**: `DELETE /v1/bridges/{BridgeArn}/sources/{SourceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveBridgeSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.RemoveBridgeSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.RemoveBridgeSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `sourceName` | `path` | `SourceName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveBridgeSourceResponse` | `removeBridgeSourceResponseSchema` | `src/models/remove-bridge-source-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateBridge

- **Signature**: `updateBridge(request: Bridges.UpdateBridgeRequest, options?: RequestOptions): ApiPromise<UpdateBridgeResponse, Bridges.UpdateBridgeError>`
- **Wire**: `PUT /v1/bridges/{BridgeArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBridgeResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.UpdateBridgeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.UpdateBridgeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `body` | `body` | — | `V1BridgesRequestUpdateBridge` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BridgesRequestUpdateBridge` | `v1BridgesRequestUpdateBridgeSchema` | `src/models/v1-bridges-request-update-bridge.ts` |
| `UpdateBridgeResponse` | `updateBridgeResponseSchema` | `src/models/update-bridge-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateBridgeOutput

- **Signature**: `updateBridgeOutput(request: Bridges.UpdateBridgeOutputRequest, options?: RequestOptions): ApiPromise<UpdateBridgeOutputResponse, Bridges.UpdateBridgeOutputError>`
- **Wire**: `PUT /v1/bridges/{BridgeArn}/outputs/{OutputName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBridgeOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.UpdateBridgeOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.UpdateBridgeOutputRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `outputName` | `path` | `OutputName` | `string` | yes |
| `body` | `body` | — | `V1BridgesOutputsRequestUpdateBridgeOutput` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BridgesOutputsRequestUpdateBridgeOutput` | `v1BridgesOutputsRequestUpdateBridgeOutputSchema` | `src/models/v1-bridges-outputs-request-update-bridge-output.ts` |
| `UpdateBridgeOutputResponse` | `updateBridgeOutputResponseSchema` | `src/models/update-bridge-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateBridgeSource

- **Signature**: `updateBridgeSource(request: Bridges.UpdateBridgeSourceRequest, options?: RequestOptions): ApiPromise<UpdateBridgeSourceResponse, Bridges.UpdateBridgeSourceError>`
- **Wire**: `PUT /v1/bridges/{BridgeArn}/sources/{SourceName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBridgeSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.UpdateBridgeSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.UpdateBridgeSourceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `sourceName` | `path` | `SourceName` | `string` | yes |
| `body` | `body` | — | `V1BridgesSourcesRequestUpdateBridgeSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BridgesSourcesRequestUpdateBridgeSource` | `v1BridgesSourcesRequestUpdateBridgeSourceSchema` | `src/models/v1-bridges-sources-request-update-bridge-source.ts` |
| `UpdateBridgeSourceResponse` | `updateBridgeSourceResponseSchema` | `src/models/update-bridge-source-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateBridgeState

- **Signature**: `updateBridgeState(request: Bridges.UpdateBridgeStateRequest, options?: RequestOptions): ApiPromise<UpdateBridgeStateResponse, Bridges.UpdateBridgeStateError>`
- **Wire**: `PUT /v1/bridges/{BridgeArn}/state`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBridgeStateResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Bridges.UpdateBridgeStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Bridges.UpdateBridgeStateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `body` | `body` | — | `V1BridgesStateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BridgesStateRequest` | `v1BridgesStateRequestSchema` | `src/models/v1-bridges-state-request.ts` |
| `UpdateBridgeStateResponse` | `updateBridgeStateResponseSchema` | `src/models/update-bridge-state-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

