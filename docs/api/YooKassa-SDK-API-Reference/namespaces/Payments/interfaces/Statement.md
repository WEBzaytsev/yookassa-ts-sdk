[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Payments](../README.md) / Statement

# Interface: Statement

Defined in: [src/types/payments/payment.type.ts:225](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L225)

Справка (квитанция) после оплаты.

## See

https://yookassa.ru/developers/payment-acceptance/getting-started/selecting-integration-scenario

## Properties

### delivery\_method

> **delivery\_method**: [`StatementDeliveryMethod`](StatementDeliveryMethod.md)

Defined in: [src/types/payments/payment.type.ts:229](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L229)

Способ доставки

***

### type

> **type**: `"payment_overview"`

Defined in: [src/types/payments/payment.type.ts:227](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L227)

Тип справки. Сейчас только `payment_overview` — квитанция по платежу
