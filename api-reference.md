# Reference

> Source: [AmazonMediaconnectClient](src/client.ts)

## Bridges

> Source: [Bridges](src/resources/bridges.ts)

<details>
<summary><code>addBridgeOutputs(request: Bridges.AddBridgeOutputsRequest, options?: RequestOptions): ApiPromise&lt;AddBridgeOutputsResponse, Bridges.AddBridgeOutputsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds outputs to an existing bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.addBridgeOutputs({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type AddBridgeOutputsResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.AddBridgeOutputsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges.addBridgeOutputs({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddBridgeOutputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>body?</code> | <code>[V1BridgesOutputsRequest](src/models/v1-bridges-outputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.addBridgeOutputs(request)`

- **OnSuccess**: <code>[AddBridgeOutputsResponse](src/models/add-bridge-outputs-response.ts)</code>
- **OnError**: throws <code>[Bridges.AddBridgeOutputsError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.addBridgeOutputs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddBridgeOutputsResponse, Bridges.AddBridgeOutputsError&gt;</code>, with `result.value` of type <code>[AddBridgeOutputsResponse](src/models/add-bridge-outputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addBridgeSources(request: Bridges.AddBridgeSourcesRequest, options?: RequestOptions): ApiPromise&lt;AddBridgeSourcesResponse, Bridges.AddBridgeSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds sources to an existing bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.addBridgeSources({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type AddBridgeSourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.AddBridgeSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges.addBridgeSources({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddBridgeSourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>body?</code> | <code>[V1BridgesSourcesRequest](src/models/v1-bridges-sources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.addBridgeSources(request)`

- **OnSuccess**: <code>[AddBridgeSourcesResponse](src/models/add-bridge-sources-response.ts)</code>
- **OnError**: throws <code>[Bridges.AddBridgeSourcesError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.addBridgeSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddBridgeSourcesResponse, Bridges.AddBridgeSourcesError&gt;</code>, with `result.value` of type <code>[AddBridgeSourcesResponse](src/models/add-bridge-sources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBridge(request?: Bridges.CreateBridgeRequest, options?: RequestOptions): ApiPromise&lt;CreateBridgeResponse, Bridges.CreateBridgeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new bridge. The request must include one source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.createBridge();
  // TODO: Handle 'response' of type CreateBridgeResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.CreateBridgeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges.createBridge().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBridgeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1BridgesRequest](src/models/v1-bridges-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.createBridge(request)`

- **OnSuccess**: <code>[CreateBridgeResponse](src/models/create-bridge-response.ts)</code>
- **OnError**: throws <code>[Bridges.CreateBridgeError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.createBridge(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBridgeResponse, Bridges.CreateBridgeError&gt;</code>, with `result.value` of type <code>[CreateBridgeResponse](src/models/create-bridge-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBridge(request: Bridges.DeleteBridgeRequest, options?: RequestOptions): ApiPromise&lt;DeleteBridgeResponse, Bridges.DeleteBridgeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a bridge. Before you can delete a bridge, you must stop the bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.deleteBridge({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type DeleteBridgeResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.DeleteBridgeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges.deleteBridge({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteBridgeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.deleteBridge(request)`

- **OnSuccess**: <code>[DeleteBridgeResponse](src/models/delete-bridge-response.ts)</code>
- **OnError**: throws <code>[Bridges.DeleteBridgeError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.deleteBridge(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteBridgeResponse, Bridges.DeleteBridgeError&gt;</code>, with `result.value` of type <code>[DeleteBridgeResponse](src/models/delete-bridge-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBridge(request: Bridges.DescribeBridgeRequest, options?: RequestOptions): ApiPromise&lt;DescribeBridgeResponse, Bridges.DescribeBridgeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the details of a bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.describeBridge({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type DescribeBridgeResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.DescribeBridgeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges.describeBridge({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeBridgeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to describe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.describeBridge(request)`

- **OnSuccess**: <code>[DescribeBridgeResponse](src/models/describe-bridge-response.ts)</code>
- **OnError**: throws <code>[Bridges.DescribeBridgeError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.describeBridge(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeBridgeResponse, Bridges.DescribeBridgeError&gt;</code>, with `result.value` of type <code>[DescribeBridgeResponse](src/models/describe-bridge-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBridges(request?: Bridges.ListBridgesRequest, options?: RequestOptions): ApiPromise&lt;ListBridgesResponse, Bridges.ListBridgesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of bridges that are associated with this account and an optionally specified Amazon Resource Name (ARN). This request returns a paginated result.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.listBridges();
  // TODO: Handle 'response' of type ListBridgesResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.ListBridgesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges.listBridges().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBridgesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filterArn?</code> | <code>string</code> | Filter the list results to display only the bridges associated with the selected ARN. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per API request. For example, you submit a ListBridges request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the batch of results that you want to see. For example, you submit a ListBridges request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListBridges request a second time and specify the NextToken value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.listBridges(request)`

- **OnSuccess**: <code>[ListBridgesResponse](src/models/list-bridges-response.ts)</code>
- **OnError**: throws <code>[Bridges.ListBridgesError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.listBridges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBridgesResponse, Bridges.ListBridgesError&gt;</code>, with `result.value` of type <code>[ListBridgesResponse](src/models/list-bridges-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeBridgeOutput(request: Bridges.RemoveBridgeOutputRequest, options?: RequestOptions): ApiPromise&lt;RemoveBridgeOutputResponse, Bridges.RemoveBridgeOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an output from a bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.removeBridgeOutput({
    bridgeArn: "some example string",
    outputName: "some example string",
  });
  // TODO: Handle 'response' of type RemoveBridgeOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.RemoveBridgeOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges
  .removeBridgeOutput({ bridgeArn: "some example string", outputName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveBridgeOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>outputName</code> | <code>string</code> | The name of the bridge output that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.removeBridgeOutput(request)`

- **OnSuccess**: <code>[RemoveBridgeOutputResponse](src/models/remove-bridge-output-response.ts)</code>
- **OnError**: throws <code>[Bridges.RemoveBridgeOutputError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.removeBridgeOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveBridgeOutputResponse, Bridges.RemoveBridgeOutputError&gt;</code>, with `result.value` of type <code>[RemoveBridgeOutputResponse](src/models/remove-bridge-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeBridgeSource(request: Bridges.RemoveBridgeSourceRequest, options?: RequestOptions): ApiPromise&lt;RemoveBridgeSourceResponse, Bridges.RemoveBridgeSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a source from a bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.removeBridgeSource({
    bridgeArn: "some example string",
    sourceName: "some example string",
  });
  // TODO: Handle 'response' of type RemoveBridgeSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.RemoveBridgeSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges
  .removeBridgeSource({ bridgeArn: "some example string", sourceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveBridgeSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>sourceName</code> | <code>string</code> | The name of the bridge source that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.removeBridgeSource(request)`

- **OnSuccess**: <code>[RemoveBridgeSourceResponse](src/models/remove-bridge-source-response.ts)</code>
- **OnError**: throws <code>[Bridges.RemoveBridgeSourceError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.removeBridgeSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveBridgeSourceResponse, Bridges.RemoveBridgeSourceError&gt;</code>, with `result.value` of type <code>[RemoveBridgeSourceResponse](src/models/remove-bridge-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBridge(request: Bridges.UpdateBridgeRequest, options?: RequestOptions): ApiPromise&lt;UpdateBridgeResponse, Bridges.UpdateBridgeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.updateBridge({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type UpdateBridgeResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.UpdateBridgeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges.updateBridge({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBridgeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | TheAmazon Resource Name (ARN) of the bridge that you want to update. |
| <code>body?</code> | <code>[V1BridgesRequestUpdateBridge](src/models/v1-bridges-request-update-bridge.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.updateBridge(request)`

- **OnSuccess**: <code>[UpdateBridgeResponse](src/models/update-bridge-response.ts)</code>
- **OnError**: throws <code>[Bridges.UpdateBridgeError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.updateBridge(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBridgeResponse, Bridges.UpdateBridgeError&gt;</code>, with `result.value` of type <code>[UpdateBridgeResponse](src/models/update-bridge-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBridgeOutput(request: Bridges.UpdateBridgeOutputRequest, options?: RequestOptions): ApiPromise&lt;UpdateBridgeOutputResponse, Bridges.UpdateBridgeOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing bridge output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.updateBridgeOutput({
    bridgeArn: "some example string",
    outputName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateBridgeOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.UpdateBridgeOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges
  .updateBridgeOutput({ bridgeArn: "some example string", outputName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBridgeOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>outputName</code> | <code>string</code> | Tname of the output that you want to update. |
| <code>body?</code> | <code>[V1BridgesOutputsRequestUpdateBridgeOutput](src/models/v1-bridges-outputs-request-update-bridge-output.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.updateBridgeOutput(request)`

- **OnSuccess**: <code>[UpdateBridgeOutputResponse](src/models/update-bridge-output-response.ts)</code>
- **OnError**: throws <code>[Bridges.UpdateBridgeOutputError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.updateBridgeOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBridgeOutputResponse, Bridges.UpdateBridgeOutputError&gt;</code>, with `result.value` of type <code>[UpdateBridgeOutputResponse](src/models/update-bridge-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBridgeSource(request: Bridges.UpdateBridgeSourceRequest, options?: RequestOptions): ApiPromise&lt;UpdateBridgeSourceResponse, Bridges.UpdateBridgeSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing bridge source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.updateBridgeSource({
    bridgeArn: "some example string",
    sourceName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateBridgeSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.UpdateBridgeSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges
  .updateBridgeSource({ bridgeArn: "some example string", sourceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBridgeSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>sourceName</code> | <code>string</code> | The name of the source that you want to update. |
| <code>body?</code> | <code>[V1BridgesSourcesRequestUpdateBridgeSource](src/models/v1-bridges-sources-request-update-bridge-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.updateBridgeSource(request)`

- **OnSuccess**: <code>[UpdateBridgeSourceResponse](src/models/update-bridge-source-response.ts)</code>
- **OnError**: throws <code>[Bridges.UpdateBridgeSourceError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.updateBridgeSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBridgeSourceResponse, Bridges.UpdateBridgeSourceError&gt;</code>, with `result.value` of type <code>[UpdateBridgeSourceResponse](src/models/update-bridge-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBridgeState(request: Bridges.UpdateBridgeStateRequest, options?: RequestOptions): ApiPromise&lt;UpdateBridgeStateResponse, Bridges.UpdateBridgeStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the bridge state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bridges.updateBridgeState({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type UpdateBridgeStateResponse
} catch (err) {
  // TODO: Handle 'err' of type Bridges.UpdateBridgeStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bridges.updateBridgeState({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBridgeStateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update the state of. |
| <code>body?</code> | <code>[V1BridgesStateRequest](src/models/v1-bridges-state-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bridges.updateBridgeState(request)`

- **OnSuccess**: <code>[UpdateBridgeStateResponse](src/models/update-bridge-state-response.ts)</code>
- **OnError**: throws <code>[Bridges.UpdateBridgeStateError](src/resources/bridges.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bridges.updateBridgeState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBridgeStateResponse, Bridges.UpdateBridgeStateError&gt;</code>, with `result.value` of type <code>[UpdateBridgeStateResponse](src/models/update-bridge-state-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DestinationendpointApi

> Source: [DestinationendpointApi](src/resources/destinationendpoint-api.ts)

<details>
<summary><code>batchGetDestinationEndpoint(request: DestinationendpointApi.BatchGetDestinationEndpointRequest, options?: RequestOptions): ApiPromise&lt;BatchGetDestinationEndpointResponse, DestinationendpointApi.BatchGetDestinationEndpointApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple destination endpoints in a single request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinationendpointApi.batchGetDestinationEndpoint({
    arns: ["some example string"],
  });
  // TODO: Handle 'response' of type BatchGetDestinationEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type DestinationendpointApi.BatchGetDestinationEndpointApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationendpointApi
  .batchGetDestinationEndpoint({ arns: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetDestinationEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of one or more destination endpoints to retrieve. You can specify from 1 to 20 ARNs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationendpointApi.batchGetDestinationEndpoint(request)`

- **OnSuccess**: <code>[BatchGetDestinationEndpointResponse](src/models/batch-get-destination-endpoint-response.ts)</code>
- **OnError**: throws <code>[DestinationendpointApi.BatchGetDestinationEndpointApiError](src/resources/destinationendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationendpointApi.batchGetDestinationEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetDestinationEndpointResponse, DestinationendpointApi.BatchGetDestinationEndpointApiError&gt;</code>, with `result.value` of type <code>[BatchGetDestinationEndpointResponse](src/models/batch-get-destination-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterDestinationEndpoint(request: DestinationendpointApi.DeregisterDestinationEndpointRequest, options?: RequestOptions): ApiPromise&lt;DeregisterDestinationEndpointResponse, DestinationendpointApi.DeregisterDestinationEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters a destination endpoint from MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinationendpointApi.deregisterDestinationEndpoint({
    arn: "some example string",
  });
  // TODO: Handle 'response' of type DeregisterDestinationEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type DestinationendpointApi.DeregisterDestinationEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationendpointApi
  .deregisterDestinationEndpoint({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeregisterDestinationEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the destination endpoint to deregister. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationendpointApi.deregisterDestinationEndpoint(request)`

- **OnSuccess**: <code>[DeregisterDestinationEndpointResponse](src/models/deregister-destination-endpoint-response.ts)</code>
- **OnError**: throws <code>[DestinationendpointApi.DeregisterDestinationEndpointError](src/resources/destinationendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationendpointApi.deregisterDestinationEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeregisterDestinationEndpointResponse, DestinationendpointApi.DeregisterDestinationEndpointError&gt;</code>, with `result.value` of type <code>[DeregisterDestinationEndpointResponse](src/models/deregister-destination-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDestinationEndpoint(request: DestinationendpointApi.GetDestinationEndpointRequest, options?: RequestOptions): ApiPromise&lt;GetDestinationEndpointResponse, DestinationendpointApi.GetDestinationEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a destination endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinationendpointApi.getDestinationEndpoint({ arn: "some example string" });
  // TODO: Handle 'response' of type GetDestinationEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type DestinationendpointApi.GetDestinationEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationendpointApi
  .getDestinationEndpoint({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDestinationEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the destination endpoint to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationendpointApi.getDestinationEndpoint(request)`

- **OnSuccess**: <code>[GetDestinationEndpointResponse](src/models/get-destination-endpoint-response.ts)</code>
- **OnError**: throws <code>[DestinationendpointApi.GetDestinationEndpointError](src/resources/destinationendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationendpointApi.getDestinationEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDestinationEndpointResponse, DestinationendpointApi.GetDestinationEndpointError&gt;</code>, with `result.value` of type <code>[GetDestinationEndpointResponse](src/models/get-destination-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDestinationEndpoints(request?: DestinationendpointApi.ListDestinationEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ListDestinationEndpointsResponse, DestinationendpointApi.ListDestinationEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the destination endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinationendpointApi.listDestinationEndpoints();
  // TODO: Handle 'response' of type ListDestinationEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type DestinationendpointApi.ListDestinationEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationendpointApi.listDestinationEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDestinationEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single request. The valid range is 1 to 100. If you don't specify a value, the service returns up to 100 results. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the next page of results to return. Use the token that a previous request returned. |
| <code>body?</code> | <code>[V1DestinationEndpointsRequest](src/models/v1-destination-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationendpointApi.listDestinationEndpoints(request)`

- **OnSuccess**: <code>[ListDestinationEndpointsResponse](src/models/list-destination-endpoints-response.ts)</code>
- **OnError**: throws <code>[DestinationendpointApi.ListDestinationEndpointsError](src/resources/destinationendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationendpointApi.listDestinationEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDestinationEndpointsResponse, DestinationendpointApi.ListDestinationEndpointsError&gt;</code>, with `result.value` of type <code>[ListDestinationEndpointsResponse](src/models/list-destination-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerDestinationEndpoint(request?: DestinationendpointApi.RegisterDestinationEndpointRequest, options?: RequestOptions): ApiPromise&lt;RegisterDestinationEndpointResponse, DestinationendpointApi.RegisterDestinationEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a new destination endpoint in MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinationendpointApi.registerDestinationEndpoint();
  // TODO: Handle 'response' of type RegisterDestinationEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type DestinationendpointApi.RegisterDestinationEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationendpointApi.registerDestinationEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterDestinationEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1DestinationEndpointRequest](src/models/v1-destination-endpoint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationendpointApi.registerDestinationEndpoint(request)`

- **OnSuccess**: <code>[RegisterDestinationEndpointResponse](src/models/register-destination-endpoint-response.ts)</code>
- **OnError**: throws <code>[DestinationendpointApi.RegisterDestinationEndpointError](src/resources/destinationendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationendpointApi.registerDestinationEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterDestinationEndpointResponse, DestinationendpointApi.RegisterDestinationEndpointError&gt;</code>, with `result.value` of type <code>[RegisterDestinationEndpointResponse](src/models/register-destination-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDestinationEndpoint(request: DestinationendpointApi.UpdateDestinationEndpointRequest, options?: RequestOptions): ApiPromise&lt;UpdateDestinationEndpointResponse, DestinationendpointApi.UpdateDestinationEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of a destination endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinationendpointApi.updateDestinationEndpoint({
    arn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDestinationEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type DestinationendpointApi.UpdateDestinationEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationendpointApi
  .updateDestinationEndpoint({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDestinationEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the destination endpoint to update. |
| <code>body?</code> | <code>[V1DestinationEndpointRequestUpdateDestinationEndpoint](src/models/v1-destination-endpoint-request-update-destination-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationendpointApi.updateDestinationEndpoint(request)`

- **OnSuccess**: <code>[UpdateDestinationEndpointResponse](src/models/update-destination-endpoint-response.ts)</code>
- **OnError**: throws <code>[DestinationendpointApi.UpdateDestinationEndpointError](src/resources/destinationendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationendpointApi.updateDestinationEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDestinationEndpointResponse, DestinationendpointApi.UpdateDestinationEndpointError&gt;</code>, with `result.value` of type <code>[UpdateDestinationEndpointResponse](src/models/update-destination-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Entitlements

> Source: [Entitlements](src/resources/entitlements.ts)

<details>
<summary><code>grantFlowEntitlements(request: Entitlements.GrantFlowEntitlementsRequest, options?: RequestOptions): ApiPromise&lt;GrantFlowEntitlementsResponse, Entitlements.GrantFlowEntitlementsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Grants entitlements to an existing flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.entitlements.grantFlowEntitlements({ flowArn: "some example string" });
  // TODO: Handle 'response' of type GrantFlowEntitlementsResponse
} catch (err) {
  // TODO: Handle 'err' of type Entitlements.GrantFlowEntitlementsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.entitlements
  .grantFlowEntitlements({ flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GrantFlowEntitlementsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to grant entitlements on. |
| <code>body?</code> | <code>[V1FlowsEntitlementsRequest](src/models/v1-flows-entitlements-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.entitlements.grantFlowEntitlements(request)`

- **OnSuccess**: <code>[GrantFlowEntitlementsResponse](src/models/grant-flow-entitlements-response.ts)</code>
- **OnError**: throws <code>[Entitlements.GrantFlowEntitlementsError](src/resources/entitlements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.entitlements.grantFlowEntitlements(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GrantFlowEntitlementsResponse, Entitlements.GrantFlowEntitlementsError&gt;</code>, with `result.value` of type <code>[GrantFlowEntitlementsResponse](src/models/grant-flow-entitlements-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEntitlements(request?: Entitlements.ListEntitlementsRequest, options?: RequestOptions): ApiPromise&lt;ListEntitlementsResponse, Entitlements.ListEntitlementsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of all entitlements that have been granted to this account. This request returns 20 results per page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.entitlements.listEntitlements();
  // TODO: Handle 'response' of type ListEntitlementsResponse
} catch (err) {
  // TODO: Handle 'err' of type Entitlements.ListEntitlementsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.entitlements.listEntitlements().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEntitlementsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per API request. For example, you submit a ListEntitlements request with set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 20 results per page. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the batch of results that you want to see. For example, you submit a ListEntitlements request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListEntitlements request a second time and specify the NextToken value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.entitlements.listEntitlements(request)`

- **OnSuccess**: <code>[ListEntitlementsResponse](src/models/list-entitlements-response.ts)</code>
- **OnError**: throws <code>[Entitlements.ListEntitlementsError](src/resources/entitlements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.entitlements.listEntitlements(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEntitlementsResponse, Entitlements.ListEntitlementsError&gt;</code>, with `result.value` of type <code>[ListEntitlementsResponse](src/models/list-entitlements-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeFlowEntitlement(request: Entitlements.RevokeFlowEntitlementRequest, options?: RequestOptions): ApiPromise&lt;RevokeFlowEntitlementResponse, Entitlements.RevokeFlowEntitlementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes an entitlement from a flow. Once an entitlement is revoked, the content becomes unavailable to the subscriber and the associated output is removed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.entitlements.revokeFlowEntitlement({
    entitlementArn: "some example string",
    flowArn: "some example string",
  });
  // TODO: Handle 'response' of type RevokeFlowEntitlementResponse
} catch (err) {
  // TODO: Handle 'err' of type Entitlements.RevokeFlowEntitlementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.entitlements
  .revokeFlowEntitlement({ entitlementArn: "some example string", flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RevokeFlowEntitlementResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>entitlementArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the entitlement that you want to revoke. |
| <code>flowArn</code> | <code>string</code> | The flow that you want to revoke an entitlement from. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.entitlements.revokeFlowEntitlement(request)`

- **OnSuccess**: <code>[RevokeFlowEntitlementResponse](src/models/revoke-flow-entitlement-response.ts)</code>
- **OnError**: throws <code>[Entitlements.RevokeFlowEntitlementError](src/resources/entitlements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.entitlements.revokeFlowEntitlement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RevokeFlowEntitlementResponse, Entitlements.RevokeFlowEntitlementError&gt;</code>, with `result.value` of type <code>[RevokeFlowEntitlementResponse](src/models/revoke-flow-entitlement-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowEntitlement(request: Entitlements.UpdateFlowEntitlementRequest, options?: RequestOptions): ApiPromise&lt;UpdateFlowEntitlementResponse, Entitlements.UpdateFlowEntitlementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an entitlement. You can change an entitlement's description, subscribers, and encryption. If you change the subscribers, the service will remove the outputs that are are used by the subscribers that are removed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.entitlements.updateFlowEntitlement({
    entitlementArn: "some example string",
    flowArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowEntitlementResponse
} catch (err) {
  // TODO: Handle 'err' of type Entitlements.UpdateFlowEntitlementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.entitlements
  .updateFlowEntitlement({ entitlementArn: "some example string", flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowEntitlementResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>entitlementArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the entitlement that you want to update. |
| <code>flowArn</code> | <code>string</code> | The ARN of the flow that is associated with the entitlement that you want to update. |
| <code>body?</code> | <code>[V1FlowsEntitlementsRequestUpdateFlowEntitlement](src/models/v1-flows-entitlements-request-update-flow-entitlement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.entitlements.updateFlowEntitlement(request)`

- **OnSuccess**: <code>[UpdateFlowEntitlementResponse](src/models/update-flow-entitlement-response.ts)</code>
- **OnError**: throws <code>[Entitlements.UpdateFlowEntitlementError](src/resources/entitlements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.entitlements.updateFlowEntitlement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowEntitlementResponse, Entitlements.UpdateFlowEntitlementError&gt;</code>, with `result.value` of type <code>[UpdateFlowEntitlementResponse](src/models/update-flow-entitlement-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Flows

> Source: [Flows](src/resources/flows.ts)

<details>
<summary><code>addFlowMediaStreams(request: Flows.AddFlowMediaStreamsRequest, options?: RequestOptions): ApiPromise&lt;AddFlowMediaStreamsResponse, Flows.AddFlowMediaStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds media streams to an existing flow. After you add a media stream to a flow, you can associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.addFlowMediaStreams({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowMediaStreamsResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.AddFlowMediaStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.addFlowMediaStreams({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowMediaStreamsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow. |
| <code>body?</code> | <code>[V1FlowsMediaStreamsRequest](src/models/v1-flows-media-streams-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.addFlowMediaStreams(request)`

- **OnSuccess**: <code>[AddFlowMediaStreamsResponse](src/models/add-flow-media-streams-response.ts)</code>
- **OnError**: throws <code>[Flows.AddFlowMediaStreamsError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.addFlowMediaStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowMediaStreamsResponse, Flows.AddFlowMediaStreamsError&gt;</code>, with `result.value` of type <code>[AddFlowMediaStreamsResponse](src/models/add-flow-media-streams-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addFlowOutputs(request: Flows.AddFlowOutputsRequest, options?: RequestOptions): ApiPromise&lt;AddFlowOutputsResponse, Flows.AddFlowOutputsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds outputs to an existing flow. You can create up to 50 outputs per flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.addFlowOutputs({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowOutputsResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.AddFlowOutputsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.addFlowOutputs({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowOutputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to add outputs to. |
| <code>body?</code> | <code>[V1FlowsOutputsRequest](src/models/v1-flows-outputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.addFlowOutputs(request)`

- **OnSuccess**: <code>[AddFlowOutputsResponse](src/models/add-flow-outputs-response.ts)</code>
- **OnError**: throws <code>[Flows.AddFlowOutputsError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.addFlowOutputs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowOutputsResponse, Flows.AddFlowOutputsError&gt;</code>, with `result.value` of type <code>[AddFlowOutputsResponse](src/models/add-flow-outputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addFlowSources(request: Flows.AddFlowSourcesRequest, options?: RequestOptions): ApiPromise&lt;AddFlowSourcesResponse, Flows.AddFlowSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds sources to a flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.addFlowSources({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowSourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.AddFlowSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.addFlowSources({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowSourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to update. |
| <code>body?</code> | <code>[V1FlowsSourceRequest](src/models/v1-flows-source-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.addFlowSources(request)`

- **OnSuccess**: <code>[AddFlowSourcesResponse](src/models/add-flow-sources-response.ts)</code>
- **OnError**: throws <code>[Flows.AddFlowSourcesError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.addFlowSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowSourcesResponse, Flows.AddFlowSourcesError&gt;</code>, with `result.value` of type <code>[AddFlowSourcesResponse](src/models/add-flow-sources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addFlowVpcInterfaces(request: Flows.AddFlowVpcInterfacesRequest, options?: RequestOptions): ApiPromise&lt;AddFlowVpcInterfacesResponse, Flows.AddFlowVpcInterfacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds VPC interfaces to a flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.addFlowVpcInterfaces({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowVpcInterfacesResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.AddFlowVpcInterfacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.addFlowVpcInterfaces({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowVpcInterfacesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to update. |
| <code>body?</code> | <code>[V1FlowsVpcInterfacesRequest](src/models/v1-flows-vpc-interfaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.addFlowVpcInterfaces(request)`

- **OnSuccess**: <code>[AddFlowVpcInterfacesResponse](src/models/add-flow-vpc-interfaces-response.ts)</code>
- **OnError**: throws <code>[Flows.AddFlowVpcInterfacesError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.addFlowVpcInterfaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowVpcInterfacesResponse, Flows.AddFlowVpcInterfacesError&gt;</code>, with `result.value` of type <code>[AddFlowVpcInterfacesResponse](src/models/add-flow-vpc-interfaces-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFlow(request?: Flows.CreateFlowRequest, options?: RequestOptions): ApiPromise&lt;CreateFlowResponse, Flows.CreateFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.createFlow();
  // TODO: Handle 'response' of type CreateFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.CreateFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.createFlow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1FlowsRequest](src/models/v1-flows-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.createFlow(request)`

- **OnSuccess**: <code>[CreateFlowResponse](src/models/create-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.CreateFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.createFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFlowResponse, Flows.CreateFlowError&gt;</code>, with `result.value` of type <code>[CreateFlowResponse](src/models/create-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFlow(request: Flows.DeleteFlowRequest, options?: RequestOptions): ApiPromise&lt;DeleteFlowResponse, Flows.DeleteFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a flow. Before you can delete a flow, you must stop the flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.deleteFlow({ flowArn: "some example string" });
  // TODO: Handle 'response' of type DeleteFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.DeleteFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.deleteFlow({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.deleteFlow(request)`

- **OnSuccess**: <code>[DeleteFlowResponse](src/models/delete-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.DeleteFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.deleteFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteFlowResponse, Flows.DeleteFlowError&gt;</code>, with `result.value` of type <code>[DeleteFlowResponse](src/models/delete-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFlow(request: Flows.DescribeFlowRequest, options?: RequestOptions): ApiPromise&lt;DescribeFlowResponse, Flows.DescribeFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the details of a flow. The response includes the flow Amazon Resource Name (ARN), name, and Availability Zone, as well as details about the source, outputs, and entitlements.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.describeFlow({ flowArn: "some example string" });
  // TODO: Handle 'response' of type DescribeFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.DescribeFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.describeFlow({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The ARN of the flow that you want to describe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.describeFlow(request)`

- **OnSuccess**: <code>[DescribeFlowResponse](src/models/describe-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.DescribeFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.describeFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeFlowResponse, Flows.DescribeFlowError&gt;</code>, with `result.value` of type <code>[DescribeFlowResponse](src/models/describe-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>grantFlowEntitlements2(request: Flows.GrantFlowEntitlements2Request, options?: RequestOptions): ApiPromise&lt;GrantFlowEntitlementsResponse, Flows.GrantFlowEntitlements2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Grants entitlements to an existing flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.grantFlowEntitlements2({ flowArn: "some example string" });
  // TODO: Handle 'response' of type GrantFlowEntitlementsResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.GrantFlowEntitlements2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.grantFlowEntitlements2({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GrantFlowEntitlementsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to grant entitlements on. |
| <code>body?</code> | <code>[V1FlowsEntitlementsRequest](src/models/v1-flows-entitlements-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.grantFlowEntitlements2(request)`

- **OnSuccess**: <code>[GrantFlowEntitlementsResponse](src/models/grant-flow-entitlements-response.ts)</code>
- **OnError**: throws <code>[Flows.GrantFlowEntitlements2Error](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.grantFlowEntitlements2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GrantFlowEntitlementsResponse, Flows.GrantFlowEntitlements2Error&gt;</code>, with `result.value` of type <code>[GrantFlowEntitlementsResponse](src/models/grant-flow-entitlements-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFlows(request?: Flows.ListFlowsRequest, options?: RequestOptions): ApiPromise&lt;ListFlowsResponse, Flows.ListFlowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of flows that are associated with this account. This request returns a paginated result.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.listFlows();
  // TODO: Handle 'response' of type ListFlowsResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.ListFlowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.listFlows().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFlowsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per API request. For example, you submit a ListFlows request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the batch of results that you want to see. For example, you submit a ListFlows request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListFlows request a second time and specify the NextToken value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.listFlows(request)`

- **OnSuccess**: <code>[ListFlowsResponse](src/models/list-flows-response.ts)</code>
- **OnError**: throws <code>[Flows.ListFlowsError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.listFlows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFlowsResponse, Flows.ListFlowsError&gt;</code>, with `result.value` of type <code>[ListFlowsResponse](src/models/list-flows-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowMediaStream(request: Flows.RemoveFlowMediaStreamRequest, options?: RequestOptions): ApiPromise&lt;RemoveFlowMediaStreamResponse, Flows.RemoveFlowMediaStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a media stream from a flow. This action is only available if the media stream is not associated with a source or output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.removeFlowMediaStream({
    flowArn: "some example string",
    mediaStreamName: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowMediaStreamResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.RemoveFlowMediaStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .removeFlowMediaStream({ flowArn: "some example string", mediaStreamName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowMediaStreamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to update. |
| <code>mediaStreamName</code> | <code>string</code> | The name of the media stream that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.removeFlowMediaStream(request)`

- **OnSuccess**: <code>[RemoveFlowMediaStreamResponse](src/models/remove-flow-media-stream-response.ts)</code>
- **OnError**: throws <code>[Flows.RemoveFlowMediaStreamError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.removeFlowMediaStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowMediaStreamResponse, Flows.RemoveFlowMediaStreamError&gt;</code>, with `result.value` of type <code>[RemoveFlowMediaStreamResponse](src/models/remove-flow-media-stream-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowOutput(request: Flows.RemoveFlowOutputRequest, options?: RequestOptions): ApiPromise&lt;RemoveFlowOutputResponse, Flows.RemoveFlowOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an output from an existing flow. This request can be made only on an output that does not have an entitlement associated with it. If the output has an entitlement, you must revoke the entitlement instead. When an entitlement is revoked from a flow, the service automatically removes the associated output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.removeFlowOutput({
    flowArn: "some example string",
    outputArn: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.RemoveFlowOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .removeFlowOutput({ flowArn: "some example string", outputArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to remove an output from. |
| <code>outputArn</code> | <code>string</code> | The ARN of the output that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.removeFlowOutput(request)`

- **OnSuccess**: <code>[RemoveFlowOutputResponse](src/models/remove-flow-output-response.ts)</code>
- **OnError**: throws <code>[Flows.RemoveFlowOutputError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.removeFlowOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowOutputResponse, Flows.RemoveFlowOutputError&gt;</code>, with `result.value` of type <code>[RemoveFlowOutputResponse](src/models/remove-flow-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowSource(request: Flows.RemoveFlowSourceRequest, options?: RequestOptions): ApiPromise&lt;RemoveFlowSourceResponse, Flows.RemoveFlowSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a source from an existing flow. This request can be made only if there is more than one source on the flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.removeFlowSource({
    flowArn: "some example string",
    sourceArn: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.RemoveFlowSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .removeFlowSource({ flowArn: "some example string", sourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to remove a source from. |
| <code>sourceArn</code> | <code>string</code> | The ARN of the source that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.removeFlowSource(request)`

- **OnSuccess**: <code>[RemoveFlowSourceResponse](src/models/remove-flow-source-response.ts)</code>
- **OnError**: throws <code>[Flows.RemoveFlowSourceError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.removeFlowSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowSourceResponse, Flows.RemoveFlowSourceError&gt;</code>, with `result.value` of type <code>[RemoveFlowSourceResponse](src/models/remove-flow-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowVpcInterface(request: Flows.RemoveFlowVpcInterfaceRequest, options?: RequestOptions): ApiPromise&lt;RemoveFlowVpcInterfaceResponse, Flows.RemoveFlowVpcInterfaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface that does not have a Source or Output associated with it. If the VPC interface is referenced by a Source or Output, you must first delete or update the Source or Output to no longer reference the VPC interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.removeFlowVpcInterface({
    flowArn: "some example string",
    vpcInterfaceName: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowVpcInterfaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.RemoveFlowVpcInterfaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .removeFlowVpcInterface({ flowArn: "some example string", vpcInterfaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowVpcInterfaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to remove a VPC interface from. |
| <code>vpcInterfaceName</code> | <code>string</code> | The name of the VPC interface that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.removeFlowVpcInterface(request)`

- **OnSuccess**: <code>[RemoveFlowVpcInterfaceResponse](src/models/remove-flow-vpc-interface-response.ts)</code>
- **OnError**: throws <code>[Flows.RemoveFlowVpcInterfaceError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.removeFlowVpcInterface(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowVpcInterfaceResponse, Flows.RemoveFlowVpcInterfaceError&gt;</code>, with `result.value` of type <code>[RemoveFlowVpcInterfaceResponse](src/models/remove-flow-vpc-interface-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeFlowEntitlement2(request: Flows.RevokeFlowEntitlement2Request, options?: RequestOptions): ApiPromise&lt;RevokeFlowEntitlementResponse, Flows.RevokeFlowEntitlement2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes an entitlement from a flow. Once an entitlement is revoked, the content becomes unavailable to the subscriber and the associated output is removed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.revokeFlowEntitlement2({
    entitlementArn: "some example string",
    flowArn: "some example string",
  });
  // TODO: Handle 'response' of type RevokeFlowEntitlementResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.RevokeFlowEntitlement2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .revokeFlowEntitlement2({ entitlementArn: "some example string", flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RevokeFlowEntitlementResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>entitlementArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the entitlement that you want to revoke. |
| <code>flowArn</code> | <code>string</code> | The flow that you want to revoke an entitlement from. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.revokeFlowEntitlement2(request)`

- **OnSuccess**: <code>[RevokeFlowEntitlementResponse](src/models/revoke-flow-entitlement-response.ts)</code>
- **OnError**: throws <code>[Flows.RevokeFlowEntitlement2Error](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.revokeFlowEntitlement2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RevokeFlowEntitlementResponse, Flows.RevokeFlowEntitlement2Error&gt;</code>, with `result.value` of type <code>[RevokeFlowEntitlementResponse](src/models/revoke-flow-entitlement-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startFlow(request: Flows.StartFlowRequest, options?: RequestOptions): ApiPromise&lt;StartFlowResponse, Flows.StartFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.startFlow({ flowArn: "some example string" });
  // TODO: Handle 'response' of type StartFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.StartFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.startFlow({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to start. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.startFlow(request)`

- **OnSuccess**: <code>[StartFlowResponse](src/models/start-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.StartFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.startFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartFlowResponse, Flows.StartFlowError&gt;</code>, with `result.value` of type <code>[StartFlowResponse](src/models/start-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopFlow(request: Flows.StopFlowRequest, options?: RequestOptions): ApiPromise&lt;StopFlowResponse, Flows.StopFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.stopFlow({ flowArn: "some example string" });
  // TODO: Handle 'response' of type StopFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.StopFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.stopFlow({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to stop. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.stopFlow(request)`

- **OnSuccess**: <code>[StopFlowResponse](src/models/stop-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.StopFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.stopFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopFlowResponse, Flows.StopFlowError&gt;</code>, with `result.value` of type <code>[StopFlowResponse](src/models/stop-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlow(request: Flows.UpdateFlowRequest, options?: RequestOptions): ApiPromise&lt;UpdateFlowResponse, Flows.UpdateFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing flow. Because UpdateFlowSources and UpdateFlow are separate operations, you can't change both the source type AND the flow size in a single request. If you have a MEDIUM flow and you want to change the flow source to NDI®: First, use the UpdateFlow operation to upgrade the flow size to LARGE. After that, you can then use the UpdateFlowSource operation to configure the NDI source. If you're switching from an NDI source to a transport stream (TS) source and want to downgrade the flow size: First, use the UpdateFlowSource operation to change the flow source type. After that, you can then use the UpdateFlow operation to downgrade the flow size to MEDIUM.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.updateFlow({ flowArn: "some example string" });
  // TODO: Handle 'response' of type UpdateFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.UpdateFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows.updateFlow({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to update. |
| <code>body?</code> | <code>[V1FlowsRequestUpdateFlow](src/models/v1-flows-request-update-flow.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.updateFlow(request)`

- **OnSuccess**: <code>[UpdateFlowResponse](src/models/update-flow-response.ts)</code>
- **OnError**: throws <code>[Flows.UpdateFlowError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.updateFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowResponse, Flows.UpdateFlowError&gt;</code>, with `result.value` of type <code>[UpdateFlowResponse](src/models/update-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowEntitlement2(request: Flows.UpdateFlowEntitlement2Request, options?: RequestOptions): ApiPromise&lt;UpdateFlowEntitlementResponse, Flows.UpdateFlowEntitlement2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an entitlement. You can change an entitlement's description, subscribers, and encryption. If you change the subscribers, the service will remove the outputs that are are used by the subscribers that are removed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.updateFlowEntitlement2({
    entitlementArn: "some example string",
    flowArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowEntitlementResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.UpdateFlowEntitlement2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .updateFlowEntitlement2({ entitlementArn: "some example string", flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowEntitlementResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>entitlementArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the entitlement that you want to update. |
| <code>flowArn</code> | <code>string</code> | The ARN of the flow that is associated with the entitlement that you want to update. |
| <code>body?</code> | <code>[V1FlowsEntitlementsRequestUpdateFlowEntitlement](src/models/v1-flows-entitlements-request-update-flow-entitlement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.updateFlowEntitlement2(request)`

- **OnSuccess**: <code>[UpdateFlowEntitlementResponse](src/models/update-flow-entitlement-response.ts)</code>
- **OnError**: throws <code>[Flows.UpdateFlowEntitlement2Error](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.updateFlowEntitlement2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowEntitlementResponse, Flows.UpdateFlowEntitlement2Error&gt;</code>, with `result.value` of type <code>[UpdateFlowEntitlementResponse](src/models/update-flow-entitlement-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowMediaStream(request: Flows.UpdateFlowMediaStreamRequest, options?: RequestOptions): ApiPromise&lt;UpdateFlowMediaStreamResponse, Flows.UpdateFlowMediaStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing media stream.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.updateFlowMediaStream({
    flowArn: "some example string",
    mediaStreamName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowMediaStreamResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.UpdateFlowMediaStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .updateFlowMediaStream({ flowArn: "some example string", mediaStreamName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowMediaStreamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that is associated with the media stream that you updated. |
| <code>mediaStreamName</code> | <code>string</code> | The media stream that you updated. |
| <code>body?</code> | <code>[V1FlowsMediaStreamsRequestUpdateFlowMediaStream](src/models/v1-flows-media-streams-request-update-flow-media-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.updateFlowMediaStream(request)`

- **OnSuccess**: <code>[UpdateFlowMediaStreamResponse](src/models/update-flow-media-stream-response.ts)</code>
- **OnError**: throws <code>[Flows.UpdateFlowMediaStreamError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.updateFlowMediaStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowMediaStreamResponse, Flows.UpdateFlowMediaStreamError&gt;</code>, with `result.value` of type <code>[UpdateFlowMediaStreamResponse](src/models/update-flow-media-stream-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowOutput(request: Flows.UpdateFlowOutputRequest, options?: RequestOptions): ApiPromise&lt;UpdateFlowOutputResponse, Flows.UpdateFlowOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing flow output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.updateFlowOutput({
    flowArn: "some example string",
    outputArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.UpdateFlowOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .updateFlowOutput({ flowArn: "some example string", outputArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that is associated with the output that you want to update. |
| <code>outputArn</code> | <code>string</code> | The ARN of the output that you want to update. |
| <code>body?</code> | <code>[V1FlowsOutputsRequestUpdateFlowOutput](src/models/v1-flows-outputs-request-update-flow-output.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.updateFlowOutput(request)`

- **OnSuccess**: <code>[UpdateFlowOutputResponse](src/models/update-flow-output-response.ts)</code>
- **OnError**: throws <code>[Flows.UpdateFlowOutputError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.updateFlowOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowOutputResponse, Flows.UpdateFlowOutputError&gt;</code>, with `result.value` of type <code>[UpdateFlowOutputResponse](src/models/update-flow-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowSource(request: Flows.UpdateFlowSourceRequest, options?: RequestOptions): ApiPromise&lt;UpdateFlowSourceResponse, Flows.UpdateFlowSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the source of a flow. Because UpdateFlowSources and UpdateFlow are separate operations, you can't change both the source type AND the flow size in a single request. If you have a MEDIUM flow and you want to change the flow source to NDI®: First, use the UpdateFlow operation to upgrade the flow size to LARGE. After that, you can then use the UpdateFlowSource operation to configure the NDI source. If you're switching from an NDI source to a transport stream (TS) source and want to downgrade the flow size: First, use the UpdateFlowSource operation to change the flow source type. After that, you can then use the UpdateFlow operation to downgrade the flow size to MEDIUM.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.updateFlowSource({
    flowArn: "some example string",
    sourceArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Flows.UpdateFlowSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .updateFlowSource({ flowArn: "some example string", sourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The ARN of the flow that you want to update. |
| <code>sourceArn</code> | <code>string</code> | The ARN of the source that you want to update. |
| <code>body?</code> | <code>[V1FlowsSourceRequestUpdateFlowSource](src/models/v1-flows-source-request-update-flow-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.updateFlowSource(request)`

- **OnSuccess**: <code>[UpdateFlowSourceResponse](src/models/update-flow-source-response.ts)</code>
- **OnError**: throws <code>[Flows.UpdateFlowSourceError](src/resources/flows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.flows.updateFlowSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowSourceResponse, Flows.UpdateFlowSourceError&gt;</code>, with `result.value` of type <code>[UpdateFlowSourceResponse](src/models/update-flow-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GatewayInstances

> Source: [GatewayInstances](src/resources/gateway-instances.ts)

<details>
<summary><code>deregisterGatewayInstance(request: GatewayInstances.DeregisterGatewayInstanceRequest, options?: RequestOptions): ApiPromise&lt;DeregisterGatewayInstanceResponse, GatewayInstances.DeregisterGatewayInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters an instance. Before you deregister an instance, all bridges running on the instance must be stopped. If you want to deregister an instance without stopping the bridges, you must use the --force option.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayInstances.deregisterGatewayInstance({
    gatewayInstanceArn: "some example string",
  });
  // TODO: Handle 'response' of type DeregisterGatewayInstanceResponse
} catch (err) {
  // TODO: Handle 'err' of type GatewayInstances.DeregisterGatewayInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayInstances
  .deregisterGatewayInstance({ gatewayInstanceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeregisterGatewayInstanceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayInstanceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the gateway that contains the instance that you want to deregister. |
| <code>force?</code> | <code>boolean</code> | Force the deregistration of an instance. Force will deregister an instance, even if there are bridges running on it. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayInstances.deregisterGatewayInstance(request)`

- **OnSuccess**: <code>[DeregisterGatewayInstanceResponse](src/models/deregister-gateway-instance-response.ts)</code>
- **OnError**: throws <code>[GatewayInstances.DeregisterGatewayInstanceError](src/resources/gateway-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayInstances.deregisterGatewayInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeregisterGatewayInstanceResponse, GatewayInstances.DeregisterGatewayInstanceError&gt;</code>, with `result.value` of type <code>[DeregisterGatewayInstanceResponse](src/models/deregister-gateway-instance-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGatewayInstance(request: GatewayInstances.DescribeGatewayInstanceRequest, options?: RequestOptions): ApiPromise&lt;DescribeGatewayInstanceResponse, GatewayInstances.DescribeGatewayInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the details of an instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayInstances.describeGatewayInstance({
    gatewayInstanceArn: "some example string",
  });
  // TODO: Handle 'response' of type DescribeGatewayInstanceResponse
} catch (err) {
  // TODO: Handle 'err' of type GatewayInstances.DescribeGatewayInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayInstances
  .describeGatewayInstance({ gatewayInstanceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeGatewayInstanceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayInstanceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the gateway instance that you want to describe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayInstances.describeGatewayInstance(request)`

- **OnSuccess**: <code>[DescribeGatewayInstanceResponse](src/models/describe-gateway-instance-response.ts)</code>
- **OnError**: throws <code>[GatewayInstances.DescribeGatewayInstanceError](src/resources/gateway-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayInstances.describeGatewayInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeGatewayInstanceResponse, GatewayInstances.DescribeGatewayInstanceError&gt;</code>, with `result.value` of type <code>[DescribeGatewayInstanceResponse](src/models/describe-gateway-instance-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGatewayInstances(request?: GatewayInstances.ListGatewayInstancesRequest, options?: RequestOptions): ApiPromise&lt;ListGatewayInstancesResponse, GatewayInstances.ListGatewayInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of instances associated with the Amazon Web Services account. This request returns a paginated result. You can use the filterArn property to display only the instances associated with the selected Gateway Amazon Resource Name (ARN).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayInstances.listGatewayInstances();
  // TODO: Handle 'response' of type ListGatewayInstancesResponse
} catch (err) {
  // TODO: Handle 'err' of type GatewayInstances.ListGatewayInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayInstances.listGatewayInstances().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGatewayInstancesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filterArn?</code> | <code>string</code> | Filter the list results to display only the instances associated with the selected Gateway ARN. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per API request. For example, you submit a ListInstances request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the batch of results that you want to see. For example, you submit a ListInstances request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListInstances request a second time and specify the NextToken value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayInstances.listGatewayInstances(request)`

- **OnSuccess**: <code>[ListGatewayInstancesResponse](src/models/list-gateway-instances-response.ts)</code>
- **OnError**: throws <code>[GatewayInstances.ListGatewayInstancesError](src/resources/gateway-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayInstances.listGatewayInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGatewayInstancesResponse, GatewayInstances.ListGatewayInstancesError&gt;</code>, with `result.value` of type <code>[ListGatewayInstancesResponse](src/models/list-gateway-instances-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGatewayInstance(request: GatewayInstances.UpdateGatewayInstanceRequest, options?: RequestOptions): ApiPromise&lt;UpdateGatewayInstanceResponse, GatewayInstances.UpdateGatewayInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing gateway instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayInstances.updateGatewayInstance({
    gatewayInstanceArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateGatewayInstanceResponse
} catch (err) {
  // TODO: Handle 'err' of type GatewayInstances.UpdateGatewayInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayInstances
  .updateGatewayInstance({ gatewayInstanceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateGatewayInstanceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayInstanceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the gateway instance that you want to update. |
| <code>body?</code> | <code>[V1GatewayInstancesRequest](src/models/v1-gateway-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayInstances.updateGatewayInstance(request)`

- **OnSuccess**: <code>[UpdateGatewayInstanceResponse](src/models/update-gateway-instance-response.ts)</code>
- **OnError**: throws <code>[GatewayInstances.UpdateGatewayInstanceError](src/resources/gateway-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayInstances.updateGatewayInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateGatewayInstanceResponse, GatewayInstances.UpdateGatewayInstanceError&gt;</code>, with `result.value` of type <code>[UpdateGatewayInstanceResponse](src/models/update-gateway-instance-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Gateways

> Source: [Gateways](src/resources/gateways.ts)

<details>
<summary><code>createGateway(request?: Gateways.CreateGatewayRequest, options?: RequestOptions): ApiPromise&lt;CreateGatewayResponse, Gateways.CreateGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new gateway. The request must include at least one network (up to four).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.createGateway();
  // TODO: Handle 'response' of type CreateGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.CreateGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.createGateway().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1GatewaysRequest](src/models/v1-gateways-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.createGateway(request)`

- **OnSuccess**: <code>[CreateGatewayResponse](src/models/create-gateway-response.ts)</code>
- **OnError**: throws <code>[Gateways.CreateGatewayError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.createGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGatewayResponse, Gateways.CreateGatewayError&gt;</code>, with `result.value` of type <code>[CreateGatewayResponse](src/models/create-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGateway(request: Gateways.DeleteGatewayRequest, options?: RequestOptions): ApiPromise&lt;DeleteGatewayResponse, Gateways.DeleteGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a gateway. Before you can delete a gateway, you must deregister its instances and delete its bridges.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.deleteGateway({ gatewayArn: "some example string" });
  // TODO: Handle 'response' of type DeleteGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.DeleteGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.deleteGateway({ gatewayArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the gateway that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.deleteGateway(request)`

- **OnSuccess**: <code>[DeleteGatewayResponse](src/models/delete-gateway-response.ts)</code>
- **OnError**: throws <code>[Gateways.DeleteGatewayError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.deleteGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteGatewayResponse, Gateways.DeleteGatewayError&gt;</code>, with `result.value` of type <code>[DeleteGatewayResponse](src/models/delete-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGateway(request: Gateways.DescribeGatewayRequest, options?: RequestOptions): ApiPromise&lt;DescribeGatewayResponse, Gateways.DescribeGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the details of a gateway. The response includes the gateway Amazon Resource Name (ARN), name, and CIDR blocks, as well as details about the networks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.describeGateway({ gatewayArn: "some example string" });
  // TODO: Handle 'response' of type DescribeGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.DescribeGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.describeGateway({ gatewayArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayArn</code> | <code>string</code> | The ARN of the gateway that you want to describe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.describeGateway(request)`

- **OnSuccess**: <code>[DescribeGatewayResponse](src/models/describe-gateway-response.ts)</code>
- **OnError**: throws <code>[Gateways.DescribeGatewayError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.describeGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeGatewayResponse, Gateways.DescribeGatewayError&gt;</code>, with `result.value` of type <code>[DescribeGatewayResponse](src/models/describe-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGateways(request?: Gateways.ListGatewaysRequest, options?: RequestOptions): ApiPromise&lt;ListGatewaysResponse, Gateways.ListGatewaysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of gateways that are associated with this account. This request returns a paginated result.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.listGateways();
  // TODO: Handle 'response' of type ListGatewaysResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.ListGatewaysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.listGateways().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGatewaysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per API request. For example, you submit a ListGateways request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the batch of results that you want to see. For example, you submit a ListGateways request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListGateways request a second time and specify the NextToken value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.listGateways(request)`

- **OnSuccess**: <code>[ListGatewaysResponse](src/models/list-gateways-response.ts)</code>
- **OnError**: throws <code>[Gateways.ListGatewaysError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.listGateways(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGatewaysResponse, Gateways.ListGatewaysError&gt;</code>, with `result.value` of type <code>[ListGatewaysResponse](src/models/list-gateways-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Mediastreams

> Source: [Mediastreams](src/resources/mediastreams.ts)

<details>
<summary><code>addFlowMediaStreams2(request: Mediastreams.AddFlowMediaStreams2Request, options?: RequestOptions): ApiPromise&lt;AddFlowMediaStreamsResponse, Mediastreams.AddFlowMediaStreams2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds media streams to an existing flow. After you add a media stream to a flow, you can associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mediastreams.addFlowMediaStreams2({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowMediaStreamsResponse
} catch (err) {
  // TODO: Handle 'err' of type Mediastreams.AddFlowMediaStreams2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mediastreams
  .addFlowMediaStreams2({ flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowMediaStreamsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow. |
| <code>body?</code> | <code>[V1FlowsMediaStreamsRequest](src/models/v1-flows-media-streams-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mediastreams.addFlowMediaStreams2(request)`

- **OnSuccess**: <code>[AddFlowMediaStreamsResponse](src/models/add-flow-media-streams-response.ts)</code>
- **OnError**: throws <code>[Mediastreams.AddFlowMediaStreams2Error](src/resources/mediastreams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mediastreams.addFlowMediaStreams2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowMediaStreamsResponse, Mediastreams.AddFlowMediaStreams2Error&gt;</code>, with `result.value` of type <code>[AddFlowMediaStreamsResponse](src/models/add-flow-media-streams-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowMediaStream2(request: Mediastreams.RemoveFlowMediaStream2Request, options?: RequestOptions): ApiPromise&lt;RemoveFlowMediaStreamResponse, Mediastreams.RemoveFlowMediaStream2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a media stream from a flow. This action is only available if the media stream is not associated with a source or output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mediastreams.removeFlowMediaStream2({
    flowArn: "some example string",
    mediaStreamName: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowMediaStreamResponse
} catch (err) {
  // TODO: Handle 'err' of type Mediastreams.RemoveFlowMediaStream2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mediastreams
  .removeFlowMediaStream2({ flowArn: "some example string", mediaStreamName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowMediaStreamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to update. |
| <code>mediaStreamName</code> | <code>string</code> | The name of the media stream that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mediastreams.removeFlowMediaStream2(request)`

- **OnSuccess**: <code>[RemoveFlowMediaStreamResponse](src/models/remove-flow-media-stream-response.ts)</code>
- **OnError**: throws <code>[Mediastreams.RemoveFlowMediaStream2Error](src/resources/mediastreams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mediastreams.removeFlowMediaStream2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowMediaStreamResponse, Mediastreams.RemoveFlowMediaStream2Error&gt;</code>, with `result.value` of type <code>[RemoveFlowMediaStreamResponse](src/models/remove-flow-media-stream-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowMediaStream2(request: Mediastreams.UpdateFlowMediaStream2Request, options?: RequestOptions): ApiPromise&lt;UpdateFlowMediaStreamResponse, Mediastreams.UpdateFlowMediaStream2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing media stream.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mediastreams.updateFlowMediaStream2({
    flowArn: "some example string",
    mediaStreamName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowMediaStreamResponse
} catch (err) {
  // TODO: Handle 'err' of type Mediastreams.UpdateFlowMediaStream2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mediastreams
  .updateFlowMediaStream2({ flowArn: "some example string", mediaStreamName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowMediaStreamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that is associated with the media stream that you updated. |
| <code>mediaStreamName</code> | <code>string</code> | The media stream that you updated. |
| <code>body?</code> | <code>[V1FlowsMediaStreamsRequestUpdateFlowMediaStream](src/models/v1-flows-media-streams-request-update-flow-media-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mediastreams.updateFlowMediaStream2(request)`

- **OnSuccess**: <code>[UpdateFlowMediaStreamResponse](src/models/update-flow-media-stream-response.ts)</code>
- **OnError**: throws <code>[Mediastreams.UpdateFlowMediaStream2Error](src/resources/mediastreams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mediastreams.updateFlowMediaStream2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowMediaStreamResponse, Mediastreams.UpdateFlowMediaStream2Error&gt;</code>, with `result.value` of type <code>[UpdateFlowMediaStreamResponse](src/models/update-flow-media-stream-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Offerings

> Source: [Offerings](src/resources/offerings.ts)

<details>
<summary><code>describeOffering(request: Offerings.DescribeOfferingRequest, options?: RequestOptions): ApiPromise&lt;DescribeOfferingResponse, Offerings.DescribeOfferingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the details of an offering. The response includes the offering description, duration, outbound bandwidth, price, and Amazon Resource Name (ARN).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offerings.describeOffering({ offeringArn: "some example string" });
  // TODO: Handle 'response' of type DescribeOfferingResponse
} catch (err) {
  // TODO: Handle 'err' of type Offerings.DescribeOfferingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offerings.describeOffering({ offeringArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOfferingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offeringArn</code> | <code>string</code> | The ARN of the offering. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offerings.describeOffering(request)`

- **OnSuccess**: <code>[DescribeOfferingResponse](src/models/describe-offering-response.ts)</code>
- **OnError**: throws <code>[Offerings.DescribeOfferingError](src/resources/offerings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offerings.describeOffering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOfferingResponse, Offerings.DescribeOfferingError&gt;</code>, with `result.value` of type <code>[DescribeOfferingResponse](src/models/describe-offering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOfferings(request?: Offerings.ListOfferingsRequest, options?: RequestOptions): ApiPromise&lt;ListOfferingsResponse, Offerings.ListOfferingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of all offerings that are available to this account in the current Amazon Web Services Region. If you have an active reservation (which means you've purchased an offering that has already started and hasn't expired yet), your account isn't eligible for other offerings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offerings.listOfferings();
  // TODO: Handle 'response' of type ListOfferingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Offerings.ListOfferingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offerings.listOfferings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOfferingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per API request. For example, you submit a ListOfferings request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the batch of results that you want to see. For example, you submit a ListOfferings request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListOfferings request a second time and specify the NextToken value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offerings.listOfferings(request)`

- **OnSuccess**: <code>[ListOfferingsResponse](src/models/list-offerings-response.ts)</code>
- **OnError**: throws <code>[Offerings.ListOfferingsError](src/resources/offerings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offerings.listOfferings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOfferingsResponse, Offerings.ListOfferingsError&gt;</code>, with `result.value` of type <code>[ListOfferingsResponse](src/models/list-offerings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>purchaseOffering(request: Offerings.PurchaseOfferingRequest, options?: RequestOptions): ApiPromise&lt;PurchaseOfferingResponse, Offerings.PurchaseOfferingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to purchase an offering. If you already have an active reservation, you can't purchase another offering.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.offerings.purchaseOffering({ offeringArn: "some example string" });
  // TODO: Handle 'response' of type PurchaseOfferingResponse
} catch (err) {
  // TODO: Handle 'err' of type Offerings.PurchaseOfferingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.offerings.purchaseOffering({ offeringArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PurchaseOfferingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offeringArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the offering. |
| <code>body?</code> | <code>[V1OfferingsRequest](src/models/v1-offerings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.offerings.purchaseOffering(request)`

- **OnSuccess**: <code>[PurchaseOfferingResponse](src/models/purchase-offering-response.ts)</code>
- **OnError**: throws <code>[Offerings.PurchaseOfferingError](src/resources/offerings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.offerings.purchaseOffering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PurchaseOfferingResponse, Offerings.PurchaseOfferingError&gt;</code>, with `result.value` of type <code>[PurchaseOfferingResponse](src/models/purchase-offering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>addFlowVpcInterfaces2(request: Operations.AddFlowVpcInterfaces2Request, options?: RequestOptions): ApiPromise&lt;AddFlowVpcInterfacesResponse, Operations.AddFlowVpcInterfaces2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds VPC interfaces to a flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.addFlowVpcInterfaces2({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowVpcInterfacesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddFlowVpcInterfaces2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addFlowVpcInterfaces2({ flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowVpcInterfacesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to update. |
| <code>body?</code> | <code>[V1FlowsVpcInterfacesRequest](src/models/v1-flows-vpc-interfaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addFlowVpcInterfaces2(request)`

- **OnSuccess**: <code>[AddFlowVpcInterfacesResponse](src/models/add-flow-vpc-interfaces-response.ts)</code>
- **OnError**: throws <code>[Operations.AddFlowVpcInterfaces2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addFlowVpcInterfaces2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowVpcInterfacesResponse, Operations.AddFlowVpcInterfaces2Error&gt;</code>, with `result.value` of type <code>[AddFlowVpcInterfacesResponse](src/models/add-flow-vpc-interfaces-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetRouterInput(request: Operations.BatchGetRouterInputRequest, options?: RequestOptions): ApiPromise&lt;BatchGetRouterInputResponse, Operations.BatchGetRouterInputApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple router inputs in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetRouterInput({ arns: ["some example string"] });
  // TODO: Handle 'response' of type BatchGetRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetRouterInputApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchGetRouterInput({ arns: ["some example string"] }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of the router inputs you want to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetRouterInput(request)`

- **OnSuccess**: <code>[BatchGetRouterInputResponse](src/models/batch-get-router-input-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetRouterInputApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetRouterInputResponse, Operations.BatchGetRouterInputApiError&gt;</code>, with `result.value` of type <code>[BatchGetRouterInputResponse](src/models/batch-get-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetRouterNetworkInterface(request: Operations.BatchGetRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise&lt;BatchGetRouterNetworkInterfaceResponse, Operations.BatchGetRouterNetworkInterfaceApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple router network interfaces in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetRouterNetworkInterface({ arns: ["some example string"] });
  // TODO: Handle 'response' of type BatchGetRouterNetworkInterfaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetRouterNetworkInterfaceApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetRouterNetworkInterface({ arns: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetRouterNetworkInterfaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of the router network interfaces you want to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetRouterNetworkInterface(request)`

- **OnSuccess**: <code>[BatchGetRouterNetworkInterfaceResponse](src/models/batch-get-router-network-interface-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetRouterNetworkInterfaceApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetRouterNetworkInterface(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetRouterNetworkInterfaceResponse, Operations.BatchGetRouterNetworkInterfaceApiError&gt;</code>, with `result.value` of type <code>[BatchGetRouterNetworkInterfaceResponse](src/models/batch-get-router-network-interface-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetRouterOutput(request: Operations.BatchGetRouterOutputRequest, options?: RequestOptions): ApiPromise&lt;BatchGetRouterOutputResponse, Operations.BatchGetRouterOutputApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple router outputs in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetRouterOutput({ arns: ["some example string"] });
  // TODO: Handle 'response' of type BatchGetRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetRouterOutputApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchGetRouterOutput({ arns: ["some example string"] }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of the router outputs you want to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetRouterOutput(request)`

- **OnSuccess**: <code>[BatchGetRouterOutputResponse](src/models/batch-get-router-output-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetRouterOutputApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetRouterOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetRouterOutputResponse, Operations.BatchGetRouterOutputApiError&gt;</code>, with `result.value` of type <code>[BatchGetRouterOutputResponse](src/models/batch-get-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetSourceEndpoint(request: Operations.BatchGetSourceEndpointRequest, options?: RequestOptions): ApiPromise&lt;BatchGetSourceEndpointResponse, Operations.BatchGetSourceEndpointApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple source endpoints in a single request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetSourceEndpoint({ arns: ["some example string"] });
  // TODO: Handle 'response' of type BatchGetSourceEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetSourceEndpointApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetSourceEndpoint({ arns: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetSourceEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of one or more source endpoints to retrieve. You can specify from 1 to 20 ARNs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetSourceEndpoint(request)`

- **OnSuccess**: <code>[BatchGetSourceEndpointResponse](src/models/batch-get-source-endpoint-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetSourceEndpointApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetSourceEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetSourceEndpointResponse, Operations.BatchGetSourceEndpointApiError&gt;</code>, with `result.value` of type <code>[BatchGetSourceEndpointResponse](src/models/batch-get-source-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>connectEndpoints(request: Operations.ConnectEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ConnectEndpointsResponse, Operations.ConnectEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Connects a source endpoint to a destination endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.connectEndpoints({
    destinationEndpointArn: "some example string",
  });
  // TODO: Handle 'response' of type ConnectEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ConnectEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .connectEndpoints({ destinationEndpointArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConnectEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>destinationEndpointArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the destination endpoint to connect. |
| <code>body?</code> | <code>[V1ConnectEndpointsRequest](src/models/v1-connect-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.connectEndpoints(request)`

- **OnSuccess**: <code>[ConnectEndpointsResponse](src/models/connect-endpoints-response.ts)</code>
- **OnError**: throws <code>[Operations.ConnectEndpointsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.connectEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConnectEndpointsResponse, Operations.ConnectEndpointsError&gt;</code>, with `result.value` of type <code>[ConnectEndpointsResponse](src/models/connect-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFlowSourceMetadata(request: Operations.DescribeFlowSourceMetadataRequest, options?: RequestOptions): ApiPromise&lt;DescribeFlowSourceMetadataResponse, Operations.DescribeFlowSourceMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The DescribeFlowSourceMetadata API is used to view information about the flow's source transport stream and programs. This API displays status messages about the flow's source as well as details about the program's video, audio, and other data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeFlowSourceMetadata({ flowArn: "some example string" });
  // TODO: Handle 'response' of type DescribeFlowSourceMetadataResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeFlowSourceMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeFlowSourceMetadata({ flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeFlowSourceMetadataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeFlowSourceMetadata(request)`

- **OnSuccess**: <code>[DescribeFlowSourceMetadataResponse](src/models/describe-flow-source-metadata-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeFlowSourceMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeFlowSourceMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeFlowSourceMetadataResponse, Operations.DescribeFlowSourceMetadataError&gt;</code>, with `result.value` of type <code>[DescribeFlowSourceMetadataResponse](src/models/describe-flow-source-metadata-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFlowSourceThumbnail(request: Operations.DescribeFlowSourceThumbnailRequest, options?: RequestOptions): ApiPromise&lt;DescribeFlowSourceThumbnailResponse, Operations.DescribeFlowSourceThumbnailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the thumbnail for the flow source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeFlowSourceThumbnail({ flowArn: "some example string" });
  // TODO: Handle 'response' of type DescribeFlowSourceThumbnailResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeFlowSourceThumbnailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeFlowSourceThumbnail({ flowArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeFlowSourceThumbnailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeFlowSourceThumbnail(request)`

- **OnSuccess**: <code>[DescribeFlowSourceThumbnailResponse](src/models/describe-flow-source-thumbnail-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeFlowSourceThumbnailError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeFlowSourceThumbnail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeFlowSourceThumbnailResponse, Operations.DescribeFlowSourceThumbnailError&gt;</code>, with `result.value` of type <code>[DescribeFlowSourceThumbnailResponse](src/models/describe-flow-source-thumbnail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disconnectEndpoints(request: Operations.DisconnectEndpointsRequest, options?: RequestOptions): ApiPromise&lt;DisconnectEndpointsResponse, Operations.DisconnectEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disconnects a source endpoint from a destination endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disconnectEndpoints({
    destinationEndpointArn: "some example string",
  });
  // TODO: Handle 'response' of type DisconnectEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisconnectEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disconnectEndpoints({ destinationEndpointArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisconnectEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>destinationEndpointArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the destination endpoint to disconnect. |
| <code>body?</code> | <code>[V1DisconnectEndpointsRequest](src/models/v1-disconnect-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disconnectEndpoints(request)`

- **OnSuccess**: <code>[DisconnectEndpointsResponse](src/models/disconnect-endpoints-response.ts)</code>
- **OnError**: throws <code>[Operations.DisconnectEndpointsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disconnectEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisconnectEndpointsResponse, Operations.DisconnectEndpointsError&gt;</code>, with `result.value` of type <code>[DisconnectEndpointsResponse](src/models/disconnect-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRouterInputSourceMetadata(request: Operations.GetRouterInputSourceMetadataRequest, options?: RequestOptions): ApiPromise&lt;GetRouterInputSourceMetadataResponse, Operations.GetRouterInputSourceMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed metadata information about a specific router input source, including stream details and connection state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getRouterInputSourceMetadata({ arn: "some example string" });
  // TODO: Handle 'response' of type GetRouterInputSourceMetadataResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRouterInputSourceMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRouterInputSourceMetadata({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouterInputSourceMetadataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router input to retrieve metadata for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRouterInputSourceMetadata(request)`

- **OnSuccess**: <code>[GetRouterInputSourceMetadataResponse](src/models/get-router-input-source-metadata-response.ts)</code>
- **OnError**: throws <code>[Operations.GetRouterInputSourceMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRouterInputSourceMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouterInputSourceMetadataResponse, Operations.GetRouterInputSourceMetadataError&gt;</code>, with `result.value` of type <code>[GetRouterInputSourceMetadataResponse](src/models/get-router-input-source-metadata-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRouterInputThumbnail(request: Operations.GetRouterInputThumbnailRequest, options?: RequestOptions): ApiPromise&lt;GetRouterInputThumbnailResponse, Operations.GetRouterInputThumbnailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the thumbnail for a router input in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getRouterInputThumbnail({ arn: "some example string" });
  // TODO: Handle 'response' of type GetRouterInputThumbnailResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRouterInputThumbnailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getRouterInputThumbnail({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouterInputThumbnailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router input that you want to see a thumbnail of. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRouterInputThumbnail(request)`

- **OnSuccess**: <code>[GetRouterInputThumbnailResponse](src/models/get-router-input-thumbnail-response.ts)</code>
- **OnError**: throws <code>[Operations.GetRouterInputThumbnailError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRouterInputThumbnail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouterInputThumbnailResponse, Operations.GetRouterInputThumbnailError&gt;</code>, with `result.value` of type <code>[GetRouterInputThumbnailResponse](src/models/get-router-input-thumbnail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRouterInputs(request?: Operations.ListRouterInputsRequest, options?: RequestOptions): ApiPromise&lt;ListRouterInputsResponse, Operations.ListRouterInputsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of router inputs in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listRouterInputs();
  // TODO: Handle 'response' of type ListRouterInputsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRouterInputsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listRouterInputs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRouterInputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of router inputs to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next page of results. |
| <code>body?</code> | <code>[V1RouterInputsRequest](src/models/v1-router-inputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRouterInputs(request)`

- **OnSuccess**: <code>[ListRouterInputsResponse](src/models/list-router-inputs-response.ts)</code>
- **OnError**: throws <code>[Operations.ListRouterInputsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRouterInputs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRouterInputsResponse, Operations.ListRouterInputsError&gt;</code>, with `result.value` of type <code>[ListRouterInputsResponse](src/models/list-router-inputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRouterNetworkInterfaces(request?: Operations.ListRouterNetworkInterfacesRequest, options?: RequestOptions): ApiPromise&lt;ListRouterNetworkInterfacesResponse, Operations.ListRouterNetworkInterfacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of router network interfaces in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listRouterNetworkInterfaces();
  // TODO: Handle 'response' of type ListRouterNetworkInterfacesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRouterNetworkInterfacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listRouterNetworkInterfaces().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRouterNetworkInterfacesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of router network interfaces to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next page of results. |
| <code>body?</code> | <code>[V1RouterNetworkInterfacesRequest](src/models/v1-router-network-interfaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRouterNetworkInterfaces(request)`

- **OnSuccess**: <code>[ListRouterNetworkInterfacesResponse](src/models/list-router-network-interfaces-response.ts)</code>
- **OnError**: throws <code>[Operations.ListRouterNetworkInterfacesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRouterNetworkInterfaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRouterNetworkInterfacesResponse, Operations.ListRouterNetworkInterfacesError&gt;</code>, with `result.value` of type <code>[ListRouterNetworkInterfacesResponse](src/models/list-router-network-interfaces-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRouterOutputs(request?: Operations.ListRouterOutputsRequest, options?: RequestOptions): ApiPromise&lt;ListRouterOutputsResponse, Operations.ListRouterOutputsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of router outputs in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listRouterOutputs();
  // TODO: Handle 'response' of type ListRouterOutputsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRouterOutputsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listRouterOutputs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRouterOutputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of router outputs to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next page of results. |
| <code>body?</code> | <code>[V1RouterOutputsRequest](src/models/v1-router-outputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRouterOutputs(request)`

- **OnSuccess**: <code>[ListRouterOutputsResponse](src/models/list-router-outputs-response.ts)</code>
- **OnError**: throws <code>[Operations.ListRouterOutputsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRouterOutputs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRouterOutputsResponse, Operations.ListRouterOutputsError&gt;</code>, with `result.value` of type <code>[ListRouterOutputsResponse](src/models/list-router-outputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSourceEndpoints(request?: Operations.ListSourceEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ListSourceEndpointsResponse, Operations.ListSourceEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the source endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listSourceEndpoints();
  // TODO: Handle 'response' of type ListSourceEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSourceEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listSourceEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSourceEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single request. The valid range is 1 to 100. If you don't specify a value, the service returns up to 100 results. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the next page of results to return. Use the token that a previous request returned. |
| <code>body?</code> | <code>[V1SourceEndpointsRequest](src/models/v1-source-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSourceEndpoints(request)`

- **OnSuccess**: <code>[ListSourceEndpointsResponse](src/models/list-source-endpoints-response.ts)</code>
- **OnError**: throws <code>[Operations.ListSourceEndpointsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSourceEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSourceEndpointsResponse, Operations.ListSourceEndpointsError&gt;</code>, with `result.value` of type <code>[ListSourceEndpointsResponse](src/models/list-source-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowVpcInterface2(request: Operations.RemoveFlowVpcInterface2Request, options?: RequestOptions): ApiPromise&lt;RemoveFlowVpcInterfaceResponse, Operations.RemoveFlowVpcInterface2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface that does not have a Source or Output associated with it. If the VPC interface is referenced by a Source or Output, you must first delete or update the Source or Output to no longer reference the VPC interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.removeFlowVpcInterface2({
    flowArn: "some example string",
    vpcInterfaceName: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowVpcInterfaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveFlowVpcInterface2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeFlowVpcInterface2({ flowArn: "some example string", vpcInterfaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowVpcInterfaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to remove a VPC interface from. |
| <code>vpcInterfaceName</code> | <code>string</code> | The name of the VPC interface that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeFlowVpcInterface2(request)`

- **OnSuccess**: <code>[RemoveFlowVpcInterfaceResponse](src/models/remove-flow-vpc-interface-response.ts)</code>
- **OnError**: throws <code>[Operations.RemoveFlowVpcInterface2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeFlowVpcInterface2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowVpcInterfaceResponse, Operations.RemoveFlowVpcInterface2Error&gt;</code>, with `result.value` of type <code>[RemoveFlowVpcInterfaceResponse](src/models/remove-flow-vpc-interface-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBridgeState2(request: Operations.UpdateBridgeState2Request, options?: RequestOptions): ApiPromise&lt;UpdateBridgeStateResponse, Operations.UpdateBridgeState2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the bridge state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateBridgeState2({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type UpdateBridgeStateResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateBridgeState2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateBridgeState2({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBridgeStateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update the state of. |
| <code>body?</code> | <code>[V1BridgesStateRequest](src/models/v1-bridges-state-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateBridgeState2(request)`

- **OnSuccess**: <code>[UpdateBridgeStateResponse](src/models/update-bridge-state-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateBridgeState2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateBridgeState2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBridgeStateResponse, Operations.UpdateBridgeState2Error&gt;</code>, with `result.value` of type <code>[UpdateBridgeStateResponse](src/models/update-bridge-state-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Outputs

> Source: [Outputs](src/resources/outputs.ts)

<details>
<summary><code>addBridgeOutputs2(request: Outputs.AddBridgeOutputs2Request, options?: RequestOptions): ApiPromise&lt;AddBridgeOutputsResponse, Outputs.AddBridgeOutputs2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds outputs to an existing bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outputs.addBridgeOutputs2({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type AddBridgeOutputsResponse
} catch (err) {
  // TODO: Handle 'err' of type Outputs.AddBridgeOutputs2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outputs.addBridgeOutputs2({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddBridgeOutputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>body?</code> | <code>[V1BridgesOutputsRequest](src/models/v1-bridges-outputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outputs.addBridgeOutputs2(request)`

- **OnSuccess**: <code>[AddBridgeOutputsResponse](src/models/add-bridge-outputs-response.ts)</code>
- **OnError**: throws <code>[Outputs.AddBridgeOutputs2Error](src/resources/outputs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outputs.addBridgeOutputs2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddBridgeOutputsResponse, Outputs.AddBridgeOutputs2Error&gt;</code>, with `result.value` of type <code>[AddBridgeOutputsResponse](src/models/add-bridge-outputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addFlowOutputs2(request: Outputs.AddFlowOutputs2Request, options?: RequestOptions): ApiPromise&lt;AddFlowOutputsResponse, Outputs.AddFlowOutputs2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds outputs to an existing flow. You can create up to 50 outputs per flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outputs.addFlowOutputs2({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowOutputsResponse
} catch (err) {
  // TODO: Handle 'err' of type Outputs.AddFlowOutputs2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outputs.addFlowOutputs2({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowOutputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to add outputs to. |
| <code>body?</code> | <code>[V1FlowsOutputsRequest](src/models/v1-flows-outputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outputs.addFlowOutputs2(request)`

- **OnSuccess**: <code>[AddFlowOutputsResponse](src/models/add-flow-outputs-response.ts)</code>
- **OnError**: throws <code>[Outputs.AddFlowOutputs2Error](src/resources/outputs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outputs.addFlowOutputs2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowOutputsResponse, Outputs.AddFlowOutputs2Error&gt;</code>, with `result.value` of type <code>[AddFlowOutputsResponse](src/models/add-flow-outputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeBridgeOutput2(request: Outputs.RemoveBridgeOutput2Request, options?: RequestOptions): ApiPromise&lt;RemoveBridgeOutputResponse, Outputs.RemoveBridgeOutput2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an output from a bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outputs.removeBridgeOutput2({
    bridgeArn: "some example string",
    outputName: "some example string",
  });
  // TODO: Handle 'response' of type RemoveBridgeOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Outputs.RemoveBridgeOutput2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outputs
  .removeBridgeOutput2({ bridgeArn: "some example string", outputName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveBridgeOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>outputName</code> | <code>string</code> | The name of the bridge output that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outputs.removeBridgeOutput2(request)`

- **OnSuccess**: <code>[RemoveBridgeOutputResponse](src/models/remove-bridge-output-response.ts)</code>
- **OnError**: throws <code>[Outputs.RemoveBridgeOutput2Error](src/resources/outputs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outputs.removeBridgeOutput2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveBridgeOutputResponse, Outputs.RemoveBridgeOutput2Error&gt;</code>, with `result.value` of type <code>[RemoveBridgeOutputResponse](src/models/remove-bridge-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowOutput2(request: Outputs.RemoveFlowOutput2Request, options?: RequestOptions): ApiPromise&lt;RemoveFlowOutputResponse, Outputs.RemoveFlowOutput2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an output from an existing flow. This request can be made only on an output that does not have an entitlement associated with it. If the output has an entitlement, you must revoke the entitlement instead. When an entitlement is revoked from a flow, the service automatically removes the associated output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outputs.removeFlowOutput2({
    flowArn: "some example string",
    outputArn: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Outputs.RemoveFlowOutput2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outputs
  .removeFlowOutput2({ flowArn: "some example string", outputArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to remove an output from. |
| <code>outputArn</code> | <code>string</code> | The ARN of the output that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outputs.removeFlowOutput2(request)`

- **OnSuccess**: <code>[RemoveFlowOutputResponse](src/models/remove-flow-output-response.ts)</code>
- **OnError**: throws <code>[Outputs.RemoveFlowOutput2Error](src/resources/outputs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outputs.removeFlowOutput2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowOutputResponse, Outputs.RemoveFlowOutput2Error&gt;</code>, with `result.value` of type <code>[RemoveFlowOutputResponse](src/models/remove-flow-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBridgeOutput2(request: Outputs.UpdateBridgeOutput2Request, options?: RequestOptions): ApiPromise&lt;UpdateBridgeOutputResponse, Outputs.UpdateBridgeOutput2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing bridge output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outputs.updateBridgeOutput2({
    bridgeArn: "some example string",
    outputName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateBridgeOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Outputs.UpdateBridgeOutput2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outputs
  .updateBridgeOutput2({ bridgeArn: "some example string", outputName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBridgeOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>outputName</code> | <code>string</code> | Tname of the output that you want to update. |
| <code>body?</code> | <code>[V1BridgesOutputsRequestUpdateBridgeOutput](src/models/v1-bridges-outputs-request-update-bridge-output.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outputs.updateBridgeOutput2(request)`

- **OnSuccess**: <code>[UpdateBridgeOutputResponse](src/models/update-bridge-output-response.ts)</code>
- **OnError**: throws <code>[Outputs.UpdateBridgeOutput2Error](src/resources/outputs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outputs.updateBridgeOutput2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBridgeOutputResponse, Outputs.UpdateBridgeOutput2Error&gt;</code>, with `result.value` of type <code>[UpdateBridgeOutputResponse](src/models/update-bridge-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowOutput2(request: Outputs.UpdateFlowOutput2Request, options?: RequestOptions): ApiPromise&lt;UpdateFlowOutputResponse, Outputs.UpdateFlowOutput2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing flow output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outputs.updateFlowOutput2({
    flowArn: "some example string",
    outputArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type Outputs.UpdateFlowOutput2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outputs
  .updateFlowOutput2({ flowArn: "some example string", outputArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that is associated with the output that you want to update. |
| <code>outputArn</code> | <code>string</code> | The ARN of the output that you want to update. |
| <code>body?</code> | <code>[V1FlowsOutputsRequestUpdateFlowOutput](src/models/v1-flows-outputs-request-update-flow-output.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outputs.updateFlowOutput2(request)`

- **OnSuccess**: <code>[UpdateFlowOutputResponse](src/models/update-flow-output-response.ts)</code>
- **OnError**: throws <code>[Outputs.UpdateFlowOutput2Error](src/resources/outputs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outputs.updateFlowOutput2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowOutputResponse, Outputs.UpdateFlowOutput2Error&gt;</code>, with `result.value` of type <code>[UpdateFlowOutputResponse](src/models/update-flow-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Reservations

> Source: [Reservations](src/resources/reservations.ts)

<details>
<summary><code>describeReservation(request: Reservations.DescribeReservationRequest, options?: RequestOptions): ApiPromise&lt;DescribeReservationResponse, Reservations.DescribeReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the details of a reservation. The response includes the reservation name, state, start date and time, and the details of the offering that make up the rest of the reservation (such as price, duration, and outbound bandwidth).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reservations.describeReservation({ reservationArn: "some example string" });
  // TODO: Handle 'response' of type DescribeReservationResponse
} catch (err) {
  // TODO: Handle 'err' of type Reservations.DescribeReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reservations
  .describeReservation({ reservationArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeReservationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reservationArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the offering. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reservations.describeReservation(request)`

- **OnSuccess**: <code>[DescribeReservationResponse](src/models/describe-reservation-response.ts)</code>
- **OnError**: throws <code>[Reservations.DescribeReservationError](src/resources/reservations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reservations.describeReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeReservationResponse, Reservations.DescribeReservationError&gt;</code>, with `result.value` of type <code>[DescribeReservationResponse](src/models/describe-reservation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReservations(request?: Reservations.ListReservationsRequest, options?: RequestOptions): ApiPromise&lt;ListReservationsResponse, Reservations.ListReservationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of all reservations that have been purchased by this account in the current Amazon Web Services Region. This list includes all reservations in all states (such as active and expired).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reservations.listReservations();
  // TODO: Handle 'response' of type ListReservationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Reservations.ListReservationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reservations.listReservations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReservationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per API request. For example, you submit a ListReservations request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the batch of results that you want to see. For example, you submit a ListReservations request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListOfferings request a second time and specify the NextToken value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reservations.listReservations(request)`

- **OnSuccess**: <code>[ListReservationsResponse](src/models/list-reservations-response.ts)</code>
- **OnError**: throws <code>[Reservations.ListReservationsError](src/resources/reservations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reservations.listReservations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReservationsResponse, Reservations.ListReservationsError&gt;</code>, with `result.value` of type <code>[ListReservationsResponse](src/models/list-reservations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RouterinputApi

> Source: [RouterinputApi](src/resources/routerinput-api.ts)

<details>
<summary><code>batchGetRouterInput2(request: RouterinputApi.BatchGetRouterInput2Request, options?: RequestOptions): ApiPromise&lt;BatchGetRouterInputResponse, RouterinputApi.BatchGetRouterInput2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple router inputs in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.batchGetRouterInput2({ arns: ["some example string"] });
  // TODO: Handle 'response' of type BatchGetRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.BatchGetRouterInput2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi
  .batchGetRouterInput2({ arns: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of the router inputs you want to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.batchGetRouterInput2(request)`

- **OnSuccess**: <code>[BatchGetRouterInputResponse](src/models/batch-get-router-input-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.BatchGetRouterInput2Error](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.batchGetRouterInput2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetRouterInputResponse, RouterinputApi.BatchGetRouterInput2Error&gt;</code>, with `result.value` of type <code>[BatchGetRouterInputResponse](src/models/batch-get-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRouterInput(request?: RouterinputApi.CreateRouterInputRequest, options?: RequestOptions): ApiPromise&lt;CreateRouterInputResponse, RouterinputApi.CreateRouterInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new router input in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.createRouterInput();
  // TODO: Handle 'response' of type CreateRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.CreateRouterInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi.createRouterInput().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1RouterInputRequest](src/models/v1-router-input-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.createRouterInput(request)`

- **OnSuccess**: <code>[CreateRouterInputResponse](src/models/create-router-input-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.CreateRouterInputError](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.createRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRouterInputResponse, RouterinputApi.CreateRouterInputError&gt;</code>, with `result.value` of type <code>[CreateRouterInputResponse](src/models/create-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRouterInput(request: RouterinputApi.DeleteRouterInputRequest, options?: RequestOptions): ApiPromise&lt;DeleteRouterInputResponse, RouterinputApi.DeleteRouterInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a router input from AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.deleteRouterInput({ arn: "some example string" });
  // TODO: Handle 'response' of type DeleteRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.DeleteRouterInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi.deleteRouterInput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router input that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.deleteRouterInput(request)`

- **OnSuccess**: <code>[DeleteRouterInputResponse](src/models/delete-router-input-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.DeleteRouterInputError](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.deleteRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteRouterInputResponse, RouterinputApi.DeleteRouterInputError&gt;</code>, with `result.value` of type <code>[DeleteRouterInputResponse](src/models/delete-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRouterInput(request: RouterinputApi.GetRouterInputRequest, options?: RequestOptions): ApiPromise&lt;GetRouterInputResponse, RouterinputApi.GetRouterInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a specific router input in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.getRouterInput({ arn: "some example string" });
  // TODO: Handle 'response' of type GetRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.GetRouterInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi.getRouterInput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router input to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.getRouterInput(request)`

- **OnSuccess**: <code>[GetRouterInputResponse](src/models/get-router-input-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.GetRouterInputError](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.getRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouterInputResponse, RouterinputApi.GetRouterInputError&gt;</code>, with `result.value` of type <code>[GetRouterInputResponse](src/models/get-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRouterInputs2(request?: RouterinputApi.ListRouterInputs2Request, options?: RequestOptions): ApiPromise&lt;ListRouterInputsResponse, RouterinputApi.ListRouterInputs2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of router inputs in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.listRouterInputs2();
  // TODO: Handle 'response' of type ListRouterInputsResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.ListRouterInputs2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi.listRouterInputs2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRouterInputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of router inputs to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next page of results. |
| <code>body?</code> | <code>[V1RouterInputsRequest](src/models/v1-router-inputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.listRouterInputs2(request)`

- **OnSuccess**: <code>[ListRouterInputsResponse](src/models/list-router-inputs-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.ListRouterInputs2Error](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.listRouterInputs2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRouterInputsResponse, RouterinputApi.ListRouterInputs2Error&gt;</code>, with `result.value` of type <code>[ListRouterInputsResponse](src/models/list-router-inputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restartRouterInput(request: RouterinputApi.RestartRouterInputRequest, options?: RequestOptions): ApiPromise&lt;RestartRouterInputResponse, RouterinputApi.RestartRouterInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restarts a router input. This operation can be used to recover from errors or refresh the input state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.restartRouterInput({ arn: "some example string" });
  // TODO: Handle 'response' of type RestartRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.RestartRouterInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi.restartRouterInput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestartRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router input that you want to restart. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.restartRouterInput(request)`

- **OnSuccess**: <code>[RestartRouterInputResponse](src/models/restart-router-input-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.RestartRouterInputError](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.restartRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestartRouterInputResponse, RouterinputApi.RestartRouterInputError&gt;</code>, with `result.value` of type <code>[RestartRouterInputResponse](src/models/restart-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startRouterInput(request: RouterinputApi.StartRouterInputRequest, options?: RequestOptions): ApiPromise&lt;StartRouterInputResponse, RouterinputApi.StartRouterInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a router input in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.startRouterInput({ arn: "some example string" });
  // TODO: Handle 'response' of type StartRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.StartRouterInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi.startRouterInput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router input that you want to start. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.startRouterInput(request)`

- **OnSuccess**: <code>[StartRouterInputResponse](src/models/start-router-input-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.StartRouterInputError](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.startRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartRouterInputResponse, RouterinputApi.StartRouterInputError&gt;</code>, with `result.value` of type <code>[StartRouterInputResponse](src/models/start-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopRouterInput(request: RouterinputApi.StopRouterInputRequest, options?: RequestOptions): ApiPromise&lt;StopRouterInputResponse, RouterinputApi.StopRouterInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a router input in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.stopRouterInput({ arn: "some example string" });
  // TODO: Handle 'response' of type StopRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.StopRouterInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi.stopRouterInput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router input that you want to stop. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.stopRouterInput(request)`

- **OnSuccess**: <code>[StopRouterInputResponse](src/models/stop-router-input-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.StopRouterInputError](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.stopRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopRouterInputResponse, RouterinputApi.StopRouterInputError&gt;</code>, with `result.value` of type <code>[StopRouterInputResponse](src/models/stop-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRouterInput(request: RouterinputApi.UpdateRouterInputRequest, options?: RequestOptions): ApiPromise&lt;UpdateRouterInputResponse, RouterinputApi.UpdateRouterInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of an existing router input in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routerinputApi.updateRouterInput({ arn: "some example string" });
  // TODO: Handle 'response' of type UpdateRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouterinputApi.UpdateRouterInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routerinputApi.updateRouterInput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router input that you want to update. |
| <code>body?</code> | <code>[V1RouterInputRequestUpdateRouterInput](src/models/v1-router-input-request-update-router-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routerinputApi.updateRouterInput(request)`

- **OnSuccess**: <code>[UpdateRouterInputResponse](src/models/update-router-input-response.ts)</code>
- **OnError**: throws <code>[RouterinputApi.UpdateRouterInputError](src/resources/routerinput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routerinputApi.updateRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRouterInputResponse, RouterinputApi.UpdateRouterInputError&gt;</code>, with `result.value` of type <code>[UpdateRouterInputResponse](src/models/update-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RouternetworkinterfaceApi

> Source: [RouternetworkinterfaceApi](src/resources/routernetworkinterface-api.ts)

<details>
<summary><code>batchGetRouterNetworkInterface2(request: RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Request, options?: RequestOptions): ApiPromise&lt;BatchGetRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple router network interfaces in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routernetworkinterfaceApi.batchGetRouterNetworkInterface2({
    arns: ["some example string"],
  });
  // TODO: Handle 'response' of type BatchGetRouterNetworkInterfaceResponse
} catch (err) {
  // TODO: Handle 'err' of type RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routernetworkinterfaceApi
  .batchGetRouterNetworkInterface2({ arns: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetRouterNetworkInterfaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of the router network interfaces you want to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routernetworkinterfaceApi.batchGetRouterNetworkInterface2(request)`

- **OnSuccess**: <code>[BatchGetRouterNetworkInterfaceResponse](src/models/batch-get-router-network-interface-response.ts)</code>
- **OnError**: throws <code>[RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error](src/resources/routernetworkinterface-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routernetworkinterfaceApi.batchGetRouterNetworkInterface2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error&gt;</code>, with `result.value` of type <code>[BatchGetRouterNetworkInterfaceResponse](src/models/batch-get-router-network-interface-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRouterNetworkInterface(request?: RouternetworkinterfaceApi.CreateRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise&lt;CreateRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new router network interface in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routernetworkinterfaceApi.createRouterNetworkInterface();
  // TODO: Handle 'response' of type CreateRouterNetworkInterfaceResponse
} catch (err) {
  // TODO: Handle 'err' of type RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routernetworkinterfaceApi.createRouterNetworkInterface().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRouterNetworkInterfaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1RouterNetworkInterfaceRequest](src/models/v1-router-network-interface-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routernetworkinterfaceApi.createRouterNetworkInterface(request)`

- **OnSuccess**: <code>[CreateRouterNetworkInterfaceResponse](src/models/create-router-network-interface-response.ts)</code>
- **OnError**: throws <code>[RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError](src/resources/routernetworkinterface-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routernetworkinterfaceApi.createRouterNetworkInterface(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError&gt;</code>, with `result.value` of type <code>[CreateRouterNetworkInterfaceResponse](src/models/create-router-network-interface-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRouterNetworkInterface(request: RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise&lt;DeleteRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a router network interface from AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routernetworkinterfaceApi.deleteRouterNetworkInterface({
    arn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteRouterNetworkInterfaceResponse
} catch (err) {
  // TODO: Handle 'err' of type RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routernetworkinterfaceApi
  .deleteRouterNetworkInterface({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteRouterNetworkInterfaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router network interface that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routernetworkinterfaceApi.deleteRouterNetworkInterface(request)`

- **OnSuccess**: <code>[DeleteRouterNetworkInterfaceResponse](src/models/delete-router-network-interface-response.ts)</code>
- **OnError**: throws <code>[RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError](src/resources/routernetworkinterface-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routernetworkinterfaceApi.deleteRouterNetworkInterface(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError&gt;</code>, with `result.value` of type <code>[DeleteRouterNetworkInterfaceResponse](src/models/delete-router-network-interface-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRouterNetworkInterface(request: RouternetworkinterfaceApi.GetRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise&lt;GetRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.GetRouterNetworkInterfaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a specific router network interface in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routernetworkinterfaceApi.getRouterNetworkInterface({
    arn: "some example string",
  });
  // TODO: Handle 'response' of type GetRouterNetworkInterfaceResponse
} catch (err) {
  // TODO: Handle 'err' of type RouternetworkinterfaceApi.GetRouterNetworkInterfaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routernetworkinterfaceApi
  .getRouterNetworkInterface({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouterNetworkInterfaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router network interface that you want to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routernetworkinterfaceApi.getRouterNetworkInterface(request)`

- **OnSuccess**: <code>[GetRouterNetworkInterfaceResponse](src/models/get-router-network-interface-response.ts)</code>
- **OnError**: throws <code>[RouternetworkinterfaceApi.GetRouterNetworkInterfaceError](src/resources/routernetworkinterface-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routernetworkinterfaceApi.getRouterNetworkInterface(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.GetRouterNetworkInterfaceError&gt;</code>, with `result.value` of type <code>[GetRouterNetworkInterfaceResponse](src/models/get-router-network-interface-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRouterNetworkInterfaces2(request?: RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Request, options?: RequestOptions): ApiPromise&lt;ListRouterNetworkInterfacesResponse, RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of router network interfaces in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routernetworkinterfaceApi.listRouterNetworkInterfaces2();
  // TODO: Handle 'response' of type ListRouterNetworkInterfacesResponse
} catch (err) {
  // TODO: Handle 'err' of type RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routernetworkinterfaceApi.listRouterNetworkInterfaces2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRouterNetworkInterfacesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of router network interfaces to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next page of results. |
| <code>body?</code> | <code>[V1RouterNetworkInterfacesRequest](src/models/v1-router-network-interfaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routernetworkinterfaceApi.listRouterNetworkInterfaces2(request)`

- **OnSuccess**: <code>[ListRouterNetworkInterfacesResponse](src/models/list-router-network-interfaces-response.ts)</code>
- **OnError**: throws <code>[RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error](src/resources/routernetworkinterface-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routernetworkinterfaceApi.listRouterNetworkInterfaces2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRouterNetworkInterfacesResponse, RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error&gt;</code>, with `result.value` of type <code>[ListRouterNetworkInterfacesResponse](src/models/list-router-network-interfaces-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRouterNetworkInterface(request: RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise&lt;UpdateRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of an existing router network interface in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routernetworkinterfaceApi.updateRouterNetworkInterface({
    arn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateRouterNetworkInterfaceResponse
} catch (err) {
  // TODO: Handle 'err' of type RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routernetworkinterfaceApi
  .updateRouterNetworkInterface({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRouterNetworkInterfaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router network interface that you want to update. |
| <code>body?</code> | <code>[V1RouterNetworkInterfaceRequestUpdateRouterNetworkInterface](src/models/v1-router-network-interface-request-update-router-network-interface.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routernetworkinterfaceApi.updateRouterNetworkInterface(request)`

- **OnSuccess**: <code>[UpdateRouterNetworkInterfaceResponse](src/models/update-router-network-interface-response.ts)</code>
- **OnError**: throws <code>[RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError](src/resources/routernetworkinterface-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routernetworkinterfaceApi.updateRouterNetworkInterface(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError&gt;</code>, with `result.value` of type <code>[UpdateRouterNetworkInterfaceResponse](src/models/update-router-network-interface-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RouteroutputApi

> Source: [RouteroutputApi](src/resources/routeroutput-api.ts)

<details>
<summary><code>batchGetRouterOutput2(request: RouteroutputApi.BatchGetRouterOutput2Request, options?: RequestOptions): ApiPromise&lt;BatchGetRouterOutputResponse, RouteroutputApi.BatchGetRouterOutput2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple router outputs in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.batchGetRouterOutput2({ arns: ["some example string"] });
  // TODO: Handle 'response' of type BatchGetRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.BatchGetRouterOutput2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi
  .batchGetRouterOutput2({ arns: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of the router outputs you want to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.batchGetRouterOutput2(request)`

- **OnSuccess**: <code>[BatchGetRouterOutputResponse](src/models/batch-get-router-output-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.BatchGetRouterOutput2Error](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.batchGetRouterOutput2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetRouterOutputResponse, RouteroutputApi.BatchGetRouterOutput2Error&gt;</code>, with `result.value` of type <code>[BatchGetRouterOutputResponse](src/models/batch-get-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRouterOutput(request?: RouteroutputApi.CreateRouterOutputRequest, options?: RequestOptions): ApiPromise&lt;CreateRouterOutputResponse, RouteroutputApi.CreateRouterOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new router output in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.createRouterOutput();
  // TODO: Handle 'response' of type CreateRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.CreateRouterOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi.createRouterOutput().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1RouterOutputRequest](src/models/v1-router-output-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.createRouterOutput(request)`

- **OnSuccess**: <code>[CreateRouterOutputResponse](src/models/create-router-output-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.CreateRouterOutputError](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.createRouterOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRouterOutputResponse, RouteroutputApi.CreateRouterOutputError&gt;</code>, with `result.value` of type <code>[CreateRouterOutputResponse](src/models/create-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRouterOutput(request: RouteroutputApi.DeleteRouterOutputRequest, options?: RequestOptions): ApiPromise&lt;DeleteRouterOutputResponse, RouteroutputApi.DeleteRouterOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a router output from AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.deleteRouterOutput({ arn: "some example string" });
  // TODO: Handle 'response' of type DeleteRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.DeleteRouterOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi.deleteRouterOutput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router output that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.deleteRouterOutput(request)`

- **OnSuccess**: <code>[DeleteRouterOutputResponse](src/models/delete-router-output-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.DeleteRouterOutputError](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.deleteRouterOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteRouterOutputResponse, RouteroutputApi.DeleteRouterOutputError&gt;</code>, with `result.value` of type <code>[DeleteRouterOutputResponse](src/models/delete-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRouterOutput(request: RouteroutputApi.GetRouterOutputRequest, options?: RequestOptions): ApiPromise&lt;GetRouterOutputResponse, RouteroutputApi.GetRouterOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a specific router output in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.getRouterOutput({ arn: "some example string" });
  // TODO: Handle 'response' of type GetRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.GetRouterOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi.getRouterOutput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router output that you want to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.getRouterOutput(request)`

- **OnSuccess**: <code>[GetRouterOutputResponse](src/models/get-router-output-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.GetRouterOutputError](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.getRouterOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouterOutputResponse, RouteroutputApi.GetRouterOutputError&gt;</code>, with `result.value` of type <code>[GetRouterOutputResponse](src/models/get-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRouterOutputs2(request?: RouteroutputApi.ListRouterOutputs2Request, options?: RequestOptions): ApiPromise&lt;ListRouterOutputsResponse, RouteroutputApi.ListRouterOutputs2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of router outputs in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.listRouterOutputs2();
  // TODO: Handle 'response' of type ListRouterOutputsResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.ListRouterOutputs2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi.listRouterOutputs2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRouterOutputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of router outputs to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next page of results. |
| <code>body?</code> | <code>[V1RouterOutputsRequest](src/models/v1-router-outputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.listRouterOutputs2(request)`

- **OnSuccess**: <code>[ListRouterOutputsResponse](src/models/list-router-outputs-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.ListRouterOutputs2Error](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.listRouterOutputs2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRouterOutputsResponse, RouteroutputApi.ListRouterOutputs2Error&gt;</code>, with `result.value` of type <code>[ListRouterOutputsResponse](src/models/list-router-outputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restartRouterOutput(request: RouteroutputApi.RestartRouterOutputRequest, options?: RequestOptions): ApiPromise&lt;RestartRouterOutputResponse, RouteroutputApi.RestartRouterOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restarts a router output. This operation can be used to recover from errors or refresh the output state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.restartRouterOutput({ arn: "some example string" });
  // TODO: Handle 'response' of type RestartRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.RestartRouterOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi.restartRouterOutput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestartRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router output that you want to restart. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.restartRouterOutput(request)`

- **OnSuccess**: <code>[RestartRouterOutputResponse](src/models/restart-router-output-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.RestartRouterOutputError](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.restartRouterOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestartRouterOutputResponse, RouteroutputApi.RestartRouterOutputError&gt;</code>, with `result.value` of type <code>[RestartRouterOutputResponse](src/models/restart-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startRouterOutput(request: RouteroutputApi.StartRouterOutputRequest, options?: RequestOptions): ApiPromise&lt;StartRouterOutputResponse, RouteroutputApi.StartRouterOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a router output in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.startRouterOutput({ arn: "some example string" });
  // TODO: Handle 'response' of type StartRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.StartRouterOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi.startRouterOutput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router output that you want to start. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.startRouterOutput(request)`

- **OnSuccess**: <code>[StartRouterOutputResponse](src/models/start-router-output-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.StartRouterOutputError](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.startRouterOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartRouterOutputResponse, RouteroutputApi.StartRouterOutputError&gt;</code>, with `result.value` of type <code>[StartRouterOutputResponse](src/models/start-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopRouterOutput(request: RouteroutputApi.StopRouterOutputRequest, options?: RequestOptions): ApiPromise&lt;StopRouterOutputResponse, RouteroutputApi.StopRouterOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a router output in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.stopRouterOutput({ arn: "some example string" });
  // TODO: Handle 'response' of type StopRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.StopRouterOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi.stopRouterOutput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router output that you want to stop. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.stopRouterOutput(request)`

- **OnSuccess**: <code>[StopRouterOutputResponse](src/models/stop-router-output-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.StopRouterOutputError](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.stopRouterOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopRouterOutputResponse, RouteroutputApi.StopRouterOutputError&gt;</code>, with `result.value` of type <code>[StopRouterOutputResponse](src/models/stop-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>takeRouterInput(request: RouteroutputApi.TakeRouterInputRequest, options?: RequestOptions): ApiPromise&lt;TakeRouterInputResponse, RouteroutputApi.TakeRouterInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a router input with a router output in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.takeRouterInput({ routerOutputArn: "some example string" });
  // TODO: Handle 'response' of type TakeRouterInputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.TakeRouterInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi
  .takeRouterInput({ routerOutputArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TakeRouterInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>routerOutputArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router output that you want to associate with a router input. |
| <code>body?</code> | <code>[V1RouterOutputTakeRouterInputRequest](src/models/v1-router-output-take-router-input-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.takeRouterInput(request)`

- **OnSuccess**: <code>[TakeRouterInputResponse](src/models/take-router-input-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.TakeRouterInputError](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.takeRouterInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TakeRouterInputResponse, RouteroutputApi.TakeRouterInputError&gt;</code>, with `result.value` of type <code>[TakeRouterInputResponse](src/models/take-router-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRouterOutput(request: RouteroutputApi.UpdateRouterOutputRequest, options?: RequestOptions): ApiPromise&lt;UpdateRouterOutputResponse, RouteroutputApi.UpdateRouterOutputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of an existing router output in AWS Elemental MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeroutputApi.updateRouterOutput({ arn: "some example string" });
  // TODO: Handle 'response' of type UpdateRouterOutputResponse
} catch (err) {
  // TODO: Handle 'err' of type RouteroutputApi.UpdateRouterOutputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeroutputApi.updateRouterOutput({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRouterOutputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the router output that you want to update. |
| <code>body?</code> | <code>[V1RouterOutputRequestUpdateRouterOutput](src/models/v1-router-output-request-update-router-output.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeroutputApi.updateRouterOutput(request)`

- **OnSuccess**: <code>[UpdateRouterOutputResponse](src/models/update-router-output-response.ts)</code>
- **OnError**: throws <code>[RouteroutputApi.UpdateRouterOutputError](src/resources/routeroutput-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeroutputApi.updateRouterOutput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRouterOutputResponse, RouteroutputApi.UpdateRouterOutputError&gt;</code>, with `result.value` of type <code>[UpdateRouterOutputResponse](src/models/update-router-output-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SourceApi

> Source: [SourceApi](src/resources/source-api.ts)

<details>
<summary><code>addFlowSources2(request: SourceApi.AddFlowSources2Request, options?: RequestOptions): ApiPromise&lt;AddFlowSourcesResponse, SourceApi.AddFlowSources2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds sources to a flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceApi.addFlowSources2({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowSourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceApi.AddFlowSources2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceApi.addFlowSources2({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowSourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to update. |
| <code>body?</code> | <code>[V1FlowsSourceRequest](src/models/v1-flows-source-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceApi.addFlowSources2(request)`

- **OnSuccess**: <code>[AddFlowSourcesResponse](src/models/add-flow-sources-response.ts)</code>
- **OnError**: throws <code>[SourceApi.AddFlowSources2Error](src/resources/source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceApi.addFlowSources2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowSourcesResponse, SourceApi.AddFlowSources2Error&gt;</code>, with `result.value` of type <code>[AddFlowSourcesResponse](src/models/add-flow-sources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowSource2(request: SourceApi.RemoveFlowSource2Request, options?: RequestOptions): ApiPromise&lt;RemoveFlowSourceResponse, SourceApi.RemoveFlowSource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a source from an existing flow. This request can be made only if there is more than one source on the flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceApi.removeFlowSource2({
    flowArn: "some example string",
    sourceArn: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceApi.RemoveFlowSource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceApi
  .removeFlowSource2({ flowArn: "some example string", sourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to remove a source from. |
| <code>sourceArn</code> | <code>string</code> | The ARN of the source that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceApi.removeFlowSource2(request)`

- **OnSuccess**: <code>[RemoveFlowSourceResponse](src/models/remove-flow-source-response.ts)</code>
- **OnError**: throws <code>[SourceApi.RemoveFlowSource2Error](src/resources/source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceApi.removeFlowSource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowSourceResponse, SourceApi.RemoveFlowSource2Error&gt;</code>, with `result.value` of type <code>[RemoveFlowSourceResponse](src/models/remove-flow-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowSource2(request: SourceApi.UpdateFlowSource2Request, options?: RequestOptions): ApiPromise&lt;UpdateFlowSourceResponse, SourceApi.UpdateFlowSource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the source of a flow. Because UpdateFlowSources and UpdateFlow are separate operations, you can't change both the source type AND the flow size in a single request. If you have a MEDIUM flow and you want to change the flow source to NDI®: First, use the UpdateFlow operation to upgrade the flow size to LARGE. After that, you can then use the UpdateFlowSource operation to configure the NDI source. If you're switching from an NDI source to a transport stream (TS) source and want to downgrade the flow size: First, use the UpdateFlowSource operation to change the flow source type. After that, you can then use the UpdateFlow operation to downgrade the flow size to MEDIUM.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceApi.updateFlowSource2({
    flowArn: "some example string",
    sourceArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceApi.UpdateFlowSource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceApi
  .updateFlowSource2({ flowArn: "some example string", sourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The ARN of the flow that you want to update. |
| <code>sourceArn</code> | <code>string</code> | The ARN of the source that you want to update. |
| <code>body?</code> | <code>[V1FlowsSourceRequestUpdateFlowSource](src/models/v1-flows-source-request-update-flow-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceApi.updateFlowSource2(request)`

- **OnSuccess**: <code>[UpdateFlowSourceResponse](src/models/update-flow-source-response.ts)</code>
- **OnError**: throws <code>[SourceApi.UpdateFlowSource2Error](src/resources/source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceApi.updateFlowSource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowSourceResponse, SourceApi.UpdateFlowSource2Error&gt;</code>, with `result.value` of type <code>[UpdateFlowSourceResponse](src/models/update-flow-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SourceendpointApi

> Source: [SourceendpointApi](src/resources/sourceendpoint-api.ts)

<details>
<summary><code>batchGetSourceEndpoint2(request: SourceendpointApi.BatchGetSourceEndpoint2Request, options?: RequestOptions): ApiPromise&lt;BatchGetSourceEndpointResponse, SourceendpointApi.BatchGetSourceEndpoint2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about multiple source endpoints in a single request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceendpointApi.batchGetSourceEndpoint2({ arns: ["some example string"] });
  // TODO: Handle 'response' of type BatchGetSourceEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceendpointApi.BatchGetSourceEndpoint2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceendpointApi
  .batchGetSourceEndpoint2({ arns: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetSourceEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arns</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of one or more source endpoints to retrieve. You can specify from 1 to 20 ARNs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceendpointApi.batchGetSourceEndpoint2(request)`

- **OnSuccess**: <code>[BatchGetSourceEndpointResponse](src/models/batch-get-source-endpoint-response.ts)</code>
- **OnError**: throws <code>[SourceendpointApi.BatchGetSourceEndpoint2Error](src/resources/sourceendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceendpointApi.batchGetSourceEndpoint2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetSourceEndpointResponse, SourceendpointApi.BatchGetSourceEndpoint2Error&gt;</code>, with `result.value` of type <code>[BatchGetSourceEndpointResponse](src/models/batch-get-source-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterSourceEndpoint(request: SourceendpointApi.DeregisterSourceEndpointRequest, options?: RequestOptions): ApiPromise&lt;DeregisterSourceEndpointResponse, SourceendpointApi.DeregisterSourceEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters a source endpoint from MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceendpointApi.deregisterSourceEndpoint({ arn: "some example string" });
  // TODO: Handle 'response' of type DeregisterSourceEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceendpointApi.DeregisterSourceEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceendpointApi
  .deregisterSourceEndpoint({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeregisterSourceEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the source endpoint to deregister. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceendpointApi.deregisterSourceEndpoint(request)`

- **OnSuccess**: <code>[DeregisterSourceEndpointResponse](src/models/deregister-source-endpoint-response.ts)</code>
- **OnError**: throws <code>[SourceendpointApi.DeregisterSourceEndpointError](src/resources/sourceendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceendpointApi.deregisterSourceEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeregisterSourceEndpointResponse, SourceendpointApi.DeregisterSourceEndpointError&gt;</code>, with `result.value` of type <code>[DeregisterSourceEndpointResponse](src/models/deregister-source-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSourceEndpoint(request: SourceendpointApi.GetSourceEndpointRequest, options?: RequestOptions): ApiPromise&lt;GetSourceEndpointResponse, SourceendpointApi.GetSourceEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a source endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceendpointApi.getSourceEndpoint({ arn: "some example string" });
  // TODO: Handle 'response' of type GetSourceEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceendpointApi.GetSourceEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceendpointApi.getSourceEndpoint({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSourceEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the source endpoint to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceendpointApi.getSourceEndpoint(request)`

- **OnSuccess**: <code>[GetSourceEndpointResponse](src/models/get-source-endpoint-response.ts)</code>
- **OnError**: throws <code>[SourceendpointApi.GetSourceEndpointError](src/resources/sourceendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceendpointApi.getSourceEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSourceEndpointResponse, SourceendpointApi.GetSourceEndpointError&gt;</code>, with `result.value` of type <code>[GetSourceEndpointResponse](src/models/get-source-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSourceEndpoints2(request?: SourceendpointApi.ListSourceEndpoints2Request, options?: RequestOptions): ApiPromise&lt;ListSourceEndpointsResponse, SourceendpointApi.ListSourceEndpoints2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the source endpoints in your account. The results are paginated. Use the NextToken value that's returned to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceendpointApi.listSourceEndpoints2();
  // TODO: Handle 'response' of type ListSourceEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceendpointApi.ListSourceEndpoints2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceendpointApi.listSourceEndpoints2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSourceEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single request. The valid range is 1 to 100. If you don't specify a value, the service returns up to 100 results. |
| <code>nextToken?</code> | <code>string</code> | The token that identifies the next page of results to return. Use the token that a previous request returned. |
| <code>body?</code> | <code>[V1SourceEndpointsRequest](src/models/v1-source-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceendpointApi.listSourceEndpoints2(request)`

- **OnSuccess**: <code>[ListSourceEndpointsResponse](src/models/list-source-endpoints-response.ts)</code>
- **OnError**: throws <code>[SourceendpointApi.ListSourceEndpoints2Error](src/resources/sourceendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceendpointApi.listSourceEndpoints2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSourceEndpointsResponse, SourceendpointApi.ListSourceEndpoints2Error&gt;</code>, with `result.value` of type <code>[ListSourceEndpointsResponse](src/models/list-source-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerSourceEndpoint(request?: SourceendpointApi.RegisterSourceEndpointRequest, options?: RequestOptions): ApiPromise&lt;RegisterSourceEndpointResponse, SourceendpointApi.RegisterSourceEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a new source endpoint in MediaConnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceendpointApi.registerSourceEndpoint();
  // TODO: Handle 'response' of type RegisterSourceEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceendpointApi.RegisterSourceEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceendpointApi.registerSourceEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterSourceEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1SourceEndpointRequest](src/models/v1-source-endpoint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceendpointApi.registerSourceEndpoint(request)`

- **OnSuccess**: <code>[RegisterSourceEndpointResponse](src/models/register-source-endpoint-response.ts)</code>
- **OnError**: throws <code>[SourceendpointApi.RegisterSourceEndpointError](src/resources/sourceendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceendpointApi.registerSourceEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterSourceEndpointResponse, SourceendpointApi.RegisterSourceEndpointError&gt;</code>, with `result.value` of type <code>[RegisterSourceEndpointResponse](src/models/register-source-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSourceEndpoint(request: SourceendpointApi.UpdateSourceEndpointRequest, options?: RequestOptions): ApiPromise&lt;UpdateSourceEndpointResponse, SourceendpointApi.UpdateSourceEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of a source endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sourceendpointApi.updateSourceEndpoint({ arn: "some example string" });
  // TODO: Handle 'response' of type UpdateSourceEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type SourceendpointApi.UpdateSourceEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceendpointApi
  .updateSourceEndpoint({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSourceEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the source endpoint to update. |
| <code>body?</code> | <code>[V1SourceEndpointRequestUpdateSourceEndpoint](src/models/v1-source-endpoint-request-update-source-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceendpointApi.updateSourceEndpoint(request)`

- **OnSuccess**: <code>[UpdateSourceEndpointResponse](src/models/update-source-endpoint-response.ts)</code>
- **OnError**: throws <code>[SourceendpointApi.UpdateSourceEndpointError](src/resources/sourceendpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceendpointApi.updateSourceEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSourceEndpointResponse, SourceendpointApi.UpdateSourceEndpointError&gt;</code>, with `result.value` of type <code>[UpdateSourceEndpointResponse](src/models/update-source-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sources

> Source: [Sources](src/resources/sources.ts)

<details>
<summary><code>addBridgeSources2(request: Sources.AddBridgeSources2Request, options?: RequestOptions): ApiPromise&lt;AddBridgeSourcesResponse, Sources.AddBridgeSources2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds sources to an existing bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sources.addBridgeSources2({ bridgeArn: "some example string" });
  // TODO: Handle 'response' of type AddBridgeSourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Sources.AddBridgeSources2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sources.addBridgeSources2({ bridgeArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddBridgeSourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>body?</code> | <code>[V1BridgesSourcesRequest](src/models/v1-bridges-sources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sources.addBridgeSources2(request)`

- **OnSuccess**: <code>[AddBridgeSourcesResponse](src/models/add-bridge-sources-response.ts)</code>
- **OnError**: throws <code>[Sources.AddBridgeSources2Error](src/resources/sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sources.addBridgeSources2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddBridgeSourcesResponse, Sources.AddBridgeSources2Error&gt;</code>, with `result.value` of type <code>[AddBridgeSourcesResponse](src/models/add-bridge-sources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addFlowSources3(request: Sources.AddFlowSources3Request, options?: RequestOptions): ApiPromise&lt;AddFlowSourcesResponse, Sources.AddFlowSources3Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds sources to a flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sources.addFlowSources3({ flowArn: "some example string" });
  // TODO: Handle 'response' of type AddFlowSourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Sources.AddFlowSources3Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sources.addFlowSources3({ flowArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddFlowSourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to update. |
| <code>body?</code> | <code>[V1FlowsSourceRequest](src/models/v1-flows-source-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sources.addFlowSources3(request)`

- **OnSuccess**: <code>[AddFlowSourcesResponse](src/models/add-flow-sources-response.ts)</code>
- **OnError**: throws <code>[Sources.AddFlowSources3Error](src/resources/sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sources.addFlowSources3(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddFlowSourcesResponse, Sources.AddFlowSources3Error&gt;</code>, with `result.value` of type <code>[AddFlowSourcesResponse](src/models/add-flow-sources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeBridgeSource2(request: Sources.RemoveBridgeSource2Request, options?: RequestOptions): ApiPromise&lt;RemoveBridgeSourceResponse, Sources.RemoveBridgeSource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a source from a bridge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sources.removeBridgeSource2({
    bridgeArn: "some example string",
    sourceName: "some example string",
  });
  // TODO: Handle 'response' of type RemoveBridgeSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Sources.RemoveBridgeSource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sources
  .removeBridgeSource2({ bridgeArn: "some example string", sourceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveBridgeSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>sourceName</code> | <code>string</code> | The name of the bridge source that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sources.removeBridgeSource2(request)`

- **OnSuccess**: <code>[RemoveBridgeSourceResponse](src/models/remove-bridge-source-response.ts)</code>
- **OnError**: throws <code>[Sources.RemoveBridgeSource2Error](src/resources/sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sources.removeBridgeSource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveBridgeSourceResponse, Sources.RemoveBridgeSource2Error&gt;</code>, with `result.value` of type <code>[RemoveBridgeSourceResponse](src/models/remove-bridge-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFlowSource3(request: Sources.RemoveFlowSource3Request, options?: RequestOptions): ApiPromise&lt;RemoveFlowSourceResponse, Sources.RemoveFlowSource3Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a source from an existing flow. This request can be made only if there is more than one source on the flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sources.removeFlowSource3({
    flowArn: "some example string",
    sourceArn: "some example string",
  });
  // TODO: Handle 'response' of type RemoveFlowSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Sources.RemoveFlowSource3Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sources
  .removeFlowSource3({ flowArn: "some example string", sourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveFlowSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the flow that you want to remove a source from. |
| <code>sourceArn</code> | <code>string</code> | The ARN of the source that you want to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sources.removeFlowSource3(request)`

- **OnSuccess**: <code>[RemoveFlowSourceResponse](src/models/remove-flow-source-response.ts)</code>
- **OnError**: throws <code>[Sources.RemoveFlowSource3Error](src/resources/sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sources.removeFlowSource3(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveFlowSourceResponse, Sources.RemoveFlowSource3Error&gt;</code>, with `result.value` of type <code>[RemoveFlowSourceResponse](src/models/remove-flow-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBridgeSource2(request: Sources.UpdateBridgeSource2Request, options?: RequestOptions): ApiPromise&lt;UpdateBridgeSourceResponse, Sources.UpdateBridgeSource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing bridge source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sources.updateBridgeSource2({
    bridgeArn: "some example string",
    sourceName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateBridgeSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Sources.UpdateBridgeSource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sources
  .updateBridgeSource2({ bridgeArn: "some example string", sourceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBridgeSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bridgeArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the bridge that you want to update. |
| <code>sourceName</code> | <code>string</code> | The name of the source that you want to update. |
| <code>body?</code> | <code>[V1BridgesSourcesRequestUpdateBridgeSource](src/models/v1-bridges-sources-request-update-bridge-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sources.updateBridgeSource2(request)`

- **OnSuccess**: <code>[UpdateBridgeSourceResponse](src/models/update-bridge-source-response.ts)</code>
- **OnError**: throws <code>[Sources.UpdateBridgeSource2Error](src/resources/sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sources.updateBridgeSource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBridgeSourceResponse, Sources.UpdateBridgeSource2Error&gt;</code>, with `result.value` of type <code>[UpdateBridgeSourceResponse](src/models/update-bridge-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFlowSource3(request: Sources.UpdateFlowSource3Request, options?: RequestOptions): ApiPromise&lt;UpdateFlowSourceResponse, Sources.UpdateFlowSource3Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the source of a flow. Because UpdateFlowSources and UpdateFlow are separate operations, you can't change both the source type AND the flow size in a single request. If you have a MEDIUM flow and you want to change the flow source to NDI®: First, use the UpdateFlow operation to upgrade the flow size to LARGE. After that, you can then use the UpdateFlowSource operation to configure the NDI source. If you're switching from an NDI source to a transport stream (TS) source and want to downgrade the flow size: First, use the UpdateFlowSource operation to change the flow source type. After that, you can then use the UpdateFlow operation to downgrade the flow size to MEDIUM.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sources.updateFlowSource3({
    flowArn: "some example string",
    sourceArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFlowSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Sources.UpdateFlowSource3Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sources
  .updateFlowSource3({ flowArn: "some example string", sourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFlowSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flowArn</code> | <code>string</code> | The ARN of the flow that you want to update. |
| <code>sourceArn</code> | <code>string</code> | The ARN of the source that you want to update. |
| <code>body?</code> | <code>[V1FlowsSourceRequestUpdateFlowSource](src/models/v1-flows-source-request-update-flow-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sources.updateFlowSource3(request)`

- **OnSuccess**: <code>[UpdateFlowSourceResponse](src/models/update-flow-source-response.ts)</code>
- **OnError**: throws <code>[Sources.UpdateFlowSource3Error](src/resources/sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sources.updateFlowSource3(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFlowSourceResponse, Sources.UpdateFlowSource3Error&gt;</code>, with `result.value` of type <code>[UpdateFlowSourceResponse](src/models/update-flow-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForGlobalResource(request: Tags.ListTagsForGlobalResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForGlobalResourceResponse, Tags.ListTagsForGlobalResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags associated with a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForGlobalResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForGlobalResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForGlobalResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForGlobalResource({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForGlobalResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the global resource whose tags you want to list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForGlobalResource(request)`

- **OnSuccess**: <code>[ListTagsForGlobalResourceResponse](src/models/list-tags-for-global-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForGlobalResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForGlobalResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForGlobalResourceResponse, Tags.ListTagsForGlobalResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForGlobalResourceResponse](src/models/list-tags-for-global-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all tags on a MediaConnect resource in the current region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) that identifies the MediaConnect resource for which to list the tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagGlobalResource(request: Tags.TagGlobalResourceRequest, options?: RequestOptions): ApiPromise&lt;string, Tags.TagGlobalResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagGlobalResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagGlobalResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagGlobalResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the global resource to tag. |
| <code>body?</code> | <code>[TagsGlobalRequest](src/models/tags-global-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagGlobalResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.TagGlobalResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagGlobalResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.TagGlobalResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified resourceArn in the current region. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are deleted as well.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) that identifies the MediaConnect resource to which to add tags. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagGlobalResource(request: Tags.UntagGlobalResourceRequest, options?: RequestOptions): ApiPromise&lt;string, Tags.UntagGlobalResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a global resource in AWS Elemental MediaConnect. The API supports the following global resources: router inputs, router outputs and router network interfaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagGlobalResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagGlobalResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagGlobalResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the global resource to remove tags from. |
| <code>tagKeys</code> | <code>string[]</code> | The keys of the tags to remove from the global resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagGlobalResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.UntagGlobalResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagGlobalResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.UntagGlobalResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource in the current region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that you want to untag. |
| <code>tagKeys</code> | <code>string[]</code> | The keys of the tags to be removed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconnectError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

