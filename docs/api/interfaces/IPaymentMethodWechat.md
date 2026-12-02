[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / IPaymentMethodWechat

# ~~Interface: IPaymentMethodWechat~~

Defined in: [src/types/payments/paymentMethod.type.ts:423](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L423)

WeChat Pay

## Deprecated

Способ оплаты для пользователей из Китая.

## Extends

- `IGeneralPayMethod`

## Properties

### ~~id~~

> **id**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:221](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L221)

Идентификатор способа оплаты

#### Inherited from

`IGeneralPayMethod.id`

***

### ~~saved~~

> **saved**: `boolean`

Defined in: [src/types/payments/paymentMethod.type.ts:223](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L223)

Сохранённый способ оплаты позволяет проводить [безакцептные списания](https://yookassa.ru/developers/payment-acceptance/scenario-extensions/recurring-payments)

#### Inherited from

`IGeneralPayMethod.saved`

***

### ~~title?~~

> `optional` **title?**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:225](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L225)

Название способа оплаты

#### Inherited from

`IGeneralPayMethod.title`

***

### ~~type~~

> **type**: [`wechat`](../enumerations/PaymentMethodsEnum.md#wechat)

Defined in: [src/types/payments/paymentMethod.type.ts:424](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L424)

#### Overrides

`IGeneralPayMethod.type`
