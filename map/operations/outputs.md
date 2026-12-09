<!-- Generated file — do not edit; regenerated with the SDK. -->

# Outputs — operations

Accessor: `client.outputs` · Source: `src/resources/outputs.ts` · 6 operations · Request and error types: namespace `Outputs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addBridgeOutputs2

- **Signature**: `addBridgeOutputs2(request: Outputs.AddBridgeOutputs2Request, options?: RequestOptions): ApiPromise<AddBridgeOutputsResponse, Outputs.AddBridgeOutputs2Error>`
- **Wire**: `POST /v1/bridges/{BridgeArn}/outputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddBridgeOutputsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Outputs.AddBridgeOutputs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outputs.AddBridgeOutputs2Request` (2):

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

### addFlowOutputs2

- **Signature**: `addFlowOutputs2(request: Outputs.AddFlowOutputs2Request, options?: RequestOptions): ApiPromise<AddFlowOutputsResponse, Outputs.AddFlowOutputs2Error>`
- **Wire**: `POST /v1/flows/{FlowArn}/outputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowOutputsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Outputs.AddFlowOutputs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"addFlowOutputs420Exception"` [420] `AddFlowOutputs420Exception` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outputs.AddFlowOutputs2Request` (2):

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

### removeBridgeOutput2

- **Signature**: `removeBridgeOutput2(request: Outputs.RemoveBridgeOutput2Request, options?: RequestOptions): ApiPromise<RemoveBridgeOutputResponse, Outputs.RemoveBridgeOutput2Error>`
- **Wire**: `DELETE /v1/bridges/{BridgeArn}/outputs/{OutputName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveBridgeOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Outputs.RemoveBridgeOutput2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outputs.RemoveBridgeOutput2Request` (2):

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

### removeFlowOutput2

- **Signature**: `removeFlowOutput2(request: Outputs.RemoveFlowOutput2Request, options?: RequestOptions): ApiPromise<RemoveFlowOutputResponse, Outputs.RemoveFlowOutput2Error>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/outputs/{OutputArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Outputs.RemoveFlowOutput2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outputs.RemoveFlowOutput2Request` (2):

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

### updateBridgeOutput2

- **Signature**: `updateBridgeOutput2(request: Outputs.UpdateBridgeOutput2Request, options?: RequestOptions): ApiPromise<UpdateBridgeOutputResponse, Outputs.UpdateBridgeOutput2Error>`
- **Wire**: `PUT /v1/bridges/{BridgeArn}/outputs/{OutputName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBridgeOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Outputs.UpdateBridgeOutput2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outputs.UpdateBridgeOutput2Request` (3):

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

### updateFlowOutput2

- **Signature**: `updateFlowOutput2(request: Outputs.UpdateFlowOutput2Request, options?: RequestOptions): ApiPromise<UpdateFlowOutputResponse, Outputs.UpdateFlowOutput2Error>`
- **Wire**: `PUT /v1/flows/{FlowArn}/outputs/{OutputArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Outputs.UpdateFlowOutput2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outputs.UpdateFlowOutput2Request` (3):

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

