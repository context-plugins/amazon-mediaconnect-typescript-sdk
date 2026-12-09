<!-- Generated file — do not edit; regenerated with the SDK. -->

# SourceApi — operations

Accessor: `client.sourceApi` · Source: `src/resources/source-api.ts` · 3 operations · Request and error types: namespace `SourceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addFlowSources2

- **Signature**: `addFlowSources2(request: SourceApi.AddFlowSources2Request, options?: RequestOptions): ApiPromise<AddFlowSourcesResponse, SourceApi.AddFlowSources2Error>`
- **Wire**: `POST /v1/flows/{FlowArn}/source`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowSourcesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceApi.AddFlowSources2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceApi.AddFlowSources2Request` (2):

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

### removeFlowSource2

- **Signature**: `removeFlowSource2(request: SourceApi.RemoveFlowSource2Request, options?: RequestOptions): ApiPromise<RemoveFlowSourceResponse, SourceApi.RemoveFlowSource2Error>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/source/{SourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceApi.RemoveFlowSource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceApi.RemoveFlowSource2Request` (2):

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

### updateFlowSource2

- **Signature**: `updateFlowSource2(request: SourceApi.UpdateFlowSource2Request, options?: RequestOptions): ApiPromise<UpdateFlowSourceResponse, SourceApi.UpdateFlowSource2Error>`
- **Wire**: `PUT /v1/flows/{FlowArn}/source/{SourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowSourceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceApi.UpdateFlowSource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceApi.UpdateFlowSource2Request` (3):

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

