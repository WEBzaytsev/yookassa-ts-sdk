[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Payouts](../README.md) / IPayout

# Interface: IPayout

Defined in: [src/types/payouts/payout.type.ts:112](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L112)

Объект выплаты.

## See

https://yookassa.ru/developers/api#payout_object

## Properties

### amount

> **amount**: [`IAmount`](../../../../interfaces/IAmount.md)

Defined in: [src/types/payouts/payout.type.ts:116](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L116)

Сумма выплаты

***

### cancellation\_details?

> `optional` **cancellation\_details?**: `object`

Defined in: [src/types/payouts/payout.type.ts:142](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L142)

Комментарий к статусу `canceled`

#### party

> **party**: [`PayoutCancellationParty`](../type-aliases/PayoutCancellationParty.md)

#### reason

> **reason**: [`PayoutCancellationReason`](../type-aliases/PayoutCancellationReason.md)

***

### created\_at

> **created\_at**: `string`

Defined in: [src/types/payouts/payout.type.ts:124](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L124)

Время создания (ISO 8601)

***

### deal?

> `optional` **deal?**: `object`

Defined in: [src/types/payouts/payout.type.ts:131](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L131)

Сделка Безопасной сделки

#### id

> **id**: `string`

***

### description?

> `optional` **description?**: `string`

Defined in: [src/types/payouts/payout.type.ts:122](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L122)

Описание транзакции (до 128 символов)

***

### id

> **id**: `string`

Defined in: [src/types/payouts/payout.type.ts:114](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L114)

ID выплаты

***

### metadata?

> `optional` **metadata?**: [`Metadata`](../../../../interfaces/Metadata.md)

Defined in: [src/types/payouts/payout.type.ts:146](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L146)

***

### payout\_destination

> **payout\_destination**: [`PayoutDestination`](../type-aliases/PayoutDestination.md)

Defined in: [src/types/payouts/payout.type.ts:120](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L120)

Платёжное средство получателя

***

### ~~receipt?~~

> `optional` **receipt?**: `object`

Defined in: [src/types/payouts/payout.type.ts:135](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L135)

#### ~~amount?~~

> `optional` **amount?**: [`IAmount`](../../../../interfaces/IAmount.md)

#### ~~npd\_receipt\_id?~~

> `optional` **npd\_receipt\_id?**: `string`

#### ~~service\_name~~

> **service\_name**: `string`

#### ~~url?~~

> `optional` **url?**: `string`

#### Deprecated

Чек самозанятого сохранён для обратной совместимости

***

### ~~self\_employed?~~

> `optional` **self\_employed?**: `object`

Defined in: [src/types/payouts/payout.type.ts:133](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L133)

#### ~~id~~

> **id**: `string`

#### Deprecated

Выплаты самозанятым больше недоступны

***

### status

> **status**: [`PayoutStatus`](../type-aliases/PayoutStatus.md)

Defined in: [src/types/payouts/payout.type.ts:118](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L118)

Статус выплаты

***

### succeeded\_at?

> `optional` **succeeded\_at?**: `string`

Defined in: [src/types/payouts/payout.type.ts:129](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L129)

Время успешного проведения (ISO 8601).
Обязательно для `succeeded`.

***

### test

> **test**: `boolean`

Defined in: [src/types/payouts/payout.type.ts:148](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payouts/payout.type.ts#L148)

Тестовая выплата
