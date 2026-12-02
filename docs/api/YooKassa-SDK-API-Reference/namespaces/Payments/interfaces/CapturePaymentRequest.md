[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Payments](../README.md) / CapturePaymentRequest

# Interface: CapturePaymentRequest

Defined in: [src/types/payments/payment.type.ts:298](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L298)

Подтверждение двухстадийного платежа (списание).

## See

https://yookassa.ru/developers/api#capture_payment

## Properties

### airline?

> `optional` **airline?**: [`IAirline`](../../../../type-aliases/IAirline.md)

Defined in: [src/types/payments/payment.type.ts:307](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L307)

Данные авиабилетов. Только для карты

***

### amount?

> `optional` **amount?**: [`IAmount`](../../../../interfaces/IAmount.md)

Defined in: [src/types/payments/payment.type.ts:303](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L303)

Сумма списания. Меньше авторизованной — частичное подтверждение.
Без поля — полная сумма.

***

### deal?

> `optional` **deal?**: `Pick`\<[`DealType`](../type-aliases/DealType.md), `"settlements"`\>

Defined in: [src/types/payments/payment.type.ts:322](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L322)

Распределение денег в Безопасной сделке при частичном подтверждении

***

### receipt?

> `optional` **receipt?**: [`ReceiptinPaymentType`](../../Receipts/type-aliases/ReceiptinPaymentType.md)

Defined in: [src/types/payments/payment.type.ts:305](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L305)

Данные чека по 54-ФЗ

***

### transfers?

> `optional` **transfers?**: `object`[]

Defined in: [src/types/payments/payment.type.ts:309](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L309)

Распределение при сплитовании

#### account\_id

> **account\_id**: `string`

ID магазина-получателя

#### amount

> **amount**: [`IAmount`](../../../../interfaces/IAmount.md)

Сумма перевода

#### description?

> `optional` **description?**: `string`

Описание (до 128 символов)

#### metadata?

> `optional` **metadata?**: [`Metadata`](../../../../interfaces/Metadata.md)

Произвольные данные

#### platform\_fee\_amount?

> `optional` **platform\_fee\_amount?**: [`IAmount`](../../../../interfaces/IAmount.md)

Комиссия платформы
