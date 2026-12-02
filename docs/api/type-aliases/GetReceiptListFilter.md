[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / GetReceiptListFilter

# Type Alias: GetReceiptListFilter

> **GetReceiptListFilter** = `Pick`\<[`GetRefundListFilter`](GetRefundListFilter.md), `"payment_id"` \| `"created_at"` \| `"limit"` \| `"cursor"`\> & `object`

Defined in: [src/types/api.types.ts:61](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L61)

## Type Declaration

### refund\_id?

> `optional` **refund\_id?**: `string`

ID возврата — все чеки по возврату. Передайте либо `payment_id`, либо `refund_id`.

#### Example

```ts
`refund_id=1da5c87d-0984-50e8-a7f3-8de646dd9ec9`
```

### status?

> `optional` **status?**: [`ReceiptStatus`](../YooKassa-SDK-API-Reference/namespaces/Receipts/type-aliases/ReceiptStatus.md)

Статус регистрации чека
