[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Payments](../README.md) / DealType

# Type Alias: DealType

> **DealType** = `object`

Defined in: [src/types/payments/payment.type.ts:88](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L88)

## Properties

### id

> **id**: `string`

Defined in: [src/types/payments/payment.type.ts:90](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L90)

ID сделки

***

### settlements

> **settlements**: `object`[]

Defined in: [src/types/payments/payment.type.ts:92](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L92)

Распределение денег

#### amount

> **amount**: [`IAmount`](../../../../interfaces/IAmount.md)

Вознаграждение продавца

#### type

> **type**: `"payout"`

Тип операции: `payout` — выплата продавцу
