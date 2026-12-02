[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / GetPaymentListFilter

# Type Alias: GetPaymentListFilter

> **GetPaymentListFilter** = `object`

Defined in: [src/types/api.types.ts:18](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L18)

## Properties

### captured\_at?

> `optional` **captured\_at?**: [`DateFilter`](DateFilter.md)

Defined in: [src/types/api.types.ts:22](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L22)

Фильтр по времени подтверждения

***

### created\_at?

> `optional` **created\_at?**: [`DateFilter`](DateFilter.md)

Defined in: [src/types/api.types.ts:20](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L20)

Фильтр по времени создания

***

### cursor?

> `optional` **cursor?**: `string`

Defined in: [src/types/api.types.ts:43](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L43)

Указатель на следующий фрагмент списка — значение `next_cursor` из предыдущего ответа.
Используйте, если объектов больше, чем `limit`.

#### Example

```ts
`cursor=37a5c87d-3984-51e8-a7f3-8de646d39ec15`
```

#### See

[Пагинация](https://yookassa.ru/developers/using-api/lists#pagination)

***

### limit?

> `optional` **limit?**: `number`

Defined in: [src/types/api.types.ts:36](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L36)

Число объектов в ответе: от 1 до 100.

#### Example

```ts
`limit=50`
```

#### Default

```ts
10
```

***

### payment\_method?

> `optional` **payment\_method?**: [`PaymentMethodsEnum`](../enumerations/PaymentMethodsEnum.md)

Defined in: [src/types/api.types.ts:27](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L27)

Фильтр по [способу оплаты](https://yookassa.ru/developers/payment-acceptance/getting-started/payment-methods#all)

#### Example

```ts
`payment_method=bank_card`
```

***

### status?

> `optional` **status?**: [`PaymentStatus`](../YooKassa-SDK-API-Reference/namespaces/Payments/type-aliases/PaymentStatus.md)

Defined in: [src/types/api.types.ts:30](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L30)

Фильтр по статусу платежа

#### Example

```ts
`status=succeeded`
```
