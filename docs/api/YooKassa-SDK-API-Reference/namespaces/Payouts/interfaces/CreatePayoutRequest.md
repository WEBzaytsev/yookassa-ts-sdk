[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Payouts](../README.md) / CreatePayoutRequest

# Interface: CreatePayoutRequest

Defined in: [src/types/payouts/payout.type.ts:157](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L157)

Запрос создания выплаты.

## See

https://yookassa.ru/developers/api#create_payout

## Properties

### amount

> **amount**: [`IAmount`](../../../../interfaces/IAmount.md)

Defined in: [src/types/payouts/payout.type.ts:159](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L159)

Сумма выплаты

***

### deal?

> `optional` **deal?**: `object`

Defined in: [src/types/payouts/payout.type.ts:178](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L178)

Сделка (Безопасная сделка)

#### id

> **id**: `string`

***

### description?

> `optional` **description?**: `string`

Defined in: [src/types/payouts/payout.type.ts:176](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L176)

Описание транзакции (до 128 символов)

***

### metadata?

> `optional` **metadata?**: [`Metadata`](../../../../interfaces/Metadata.md)

Defined in: [src/types/payouts/payout.type.ts:184](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L184)

***

### payment\_method\_id?

> `optional` **payment\_method\_id?**: `string`

Defined in: [src/types/payouts/payout.type.ts:174](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L174)

ID сохранённого способа оплаты.
Обязательно без `payout_destination_data` и `payout_token`.

***

### payout\_destination\_data?

> `optional` **payout\_destination\_data?**: [`PayoutDestinationData`](../type-aliases/PayoutDestinationData.md)

Defined in: [src/types/payouts/payout.type.ts:164](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L164)

Платёжное средство получателя.
Обязательно без `payout_token` и `payment_method_id`.

***

### payout\_token?

> `optional` **payout\_token?**: `string`

Defined in: [src/types/payouts/payout.type.ts:169](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L169)

Токенизированные данные (например, синоним карты).
Обязательно без `payout_destination_data` и `payment_method_id`.

***

### personal\_data?

> `optional` **personal\_data?**: `object`[]

Defined in: [src/types/payouts/payout.type.ts:183](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L183)

Персональные данные получателя.
Только для обычных выплат. От 1 до 2 записей.

#### id

> **id**: `string`
