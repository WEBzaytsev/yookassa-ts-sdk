[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / PaymentMethodDataCard

# Interface: PaymentMethodDataCard

Defined in: [src/types/payments/paymentMethod.type.ts:439](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L439)

Данные банковской карты для создания платежа

## Properties

### card?

> `optional` **card?**: `object`

Defined in: [src/types/payments/paymentMethod.type.ts:442](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L442)

Данные банковской карты

#### cardholder?

> `optional` **cardholder?**: `string`

Имя владельца карты

#### csc?

> `optional` **csc?**: `string`

Код CVC2 или CVV2

#### expiry\_month?

> `optional` **expiry\_month?**: `string`

Срок действия — месяц, MM

#### expiry\_year?

> `optional` **expiry\_year?**: `string`

Срок действия — год, YYYY

#### number?

> `optional` **number?**: `string`

Номер банковской карты

***

### type

> **type**: `"bank_card"`

Defined in: [src/types/payments/paymentMethod.type.ts:440](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L440)
