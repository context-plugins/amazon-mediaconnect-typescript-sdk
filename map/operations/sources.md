<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sources — operations

Accessor: `client.sources` · Source: `src/resources/sources.ts` · 6 operations · Request and error types: namespace `Sources`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addBridgeSources2

- **Signature**: `addBridgeSources2(request: Sources.AddBridgeSources2Request, options?: RequestOptions): ApiPromise<AddBridgeSourcesResponse, Sources.AddBridgeSources2Error>`
- **Wire**: `POST /v1/bridges/{BridgeArn}/sources`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddBridgeSourcesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Sources.AddBridgeSources2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sources.AddBridgeSources2Request` (2):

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

### addFlowSources3

- **Signature**: `addFlowSources3(request: Sources.AddFlowSources3Request, options?: RequestOptions): ApiPromise<AddFlowSourcesResponse, Sources.AddFlowSources3Error>`
- **Wire**: `POST /v1/flows/{FlowArn}/source`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowSourcesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Sources.AddFlowSources3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sources.AddFlowSources3Request` (2):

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

### removeBridgeSource2

- **Signature**: `removeBridgeSource2(request: Sources.RemoveBridgeSource2Request, options?: RequestOptions): ApiPromise<RemoveBridgeSourceResponse, Sources.RemoveBridgeSource2Error>`
- **Wire**: `DELETE /v1/bridges/{BridgeArn}/sources/{SourceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveBridgeSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Sources.RemoveBridgeSource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sources.RemoveBridgeSource2Request` (2):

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

### removeFlowSource3

- **Signature**: `removeFlowSource3(request: Sources.RemoveFlowSource3Request, options?: RequestOptions): ApiPromise<RemoveFlowSourceResponse, Sources.RemoveFlowSource3Error>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/source/{SourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Sources.RemoveFlowSource3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sources.RemoveFlowSource3Request` (2):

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

### updateBridgeSource2

- **Signature**: `updateBridgeSource2(request: Sources.UpdateBridgeSource2Request, options?: RequestOptions): ApiPromise<UpdateBridgeSourceResponse, Sources.UpdateBridgeSource2Error>`
- **Wire**: `PUT /v1/bridges/{BridgeArn}/sources/{SourceName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBridgeSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Sources.UpdateBridgeSource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sources.UpdateBridgeSource2Request` (3):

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

### updateFlowSource3

- **Signature**: `updateFlowSource3(request: Sources.UpdateFlowSource3Request, options?: RequestOptions): ApiPromise<UpdateFlowSourceResponse, Sources.UpdateFlowSource3Error>`
- **Wire**: `PUT /v1/flows/{FlowArn}/source/{SourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Sources.UpdateFlowSource3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sources.UpdateFlowSource3Request` (3):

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

