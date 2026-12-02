[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / IBankCardData

# Interface: IBankCardData

Defined in: [src/types/payments/paymentMethod.type.ts:192](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L192)

Данные банковской карты в ответе API

## See

https://yookassa.ru/developers/api#payment_object_payment_method_card

## Properties

### card\_product?

> `optional` **card\_product?**: `object`

Defined in: [src/types/payments/paymentMethod.type.ts:204](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L204)

Продукт банковской карты

#### code

> **code**: `string`

Код продукта карты

#### name?

> `optional` **name?**: `string`

Название продукта карты

***

### card\_type

> **card\_type**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:202](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L202)

Тип банковской карты

***

### expiry\_month

> **expiry\_month**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:200](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L200)

Срок действия — месяц (MM)

***

### expiry\_year

> **expiry\_year**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:198](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L198)

Срок действия — год (YYYY)

***

### first6?

> `optional` **first6?**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:194](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L194)

Первые 6 цифр номера карты (BIN)

***

### issuer\_country?

> `optional` **issuer\_country?**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:211](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L211)

Код страны банка-эмитента (ISO 3166-1 alpha-2)

***

### issuer\_name?

> `optional` **issuer\_name?**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:213](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L213)

Название банка-эмитента

***

### last4

> **last4**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:196](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L196)

Последние 4 цифры номера карты

***

### source?

> `optional` **source?**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:215](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L215)

Источник данных карты — если использовали Pay-сервис
