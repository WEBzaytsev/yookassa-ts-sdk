[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / IPaymentMethodSberBnpl

# Interface: IPaymentMethodSberBnpl

Defined in: [src/types/payments/paymentMethod.type.ts:391](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L391)

Плати частями (BNPL от СберБанка)

## Remarks

- Вернуть платёж можно только в течение **1 года** с момента создания (с 22 мая 2026 г., включая ранее созданные платежи).
- Максимальная сумма одного платежа: **50 000 ₽** (с 23 апреля 2026 г.).
- Доступен только срок рассрочки **2 месяца** (платёж раз в две недели); сроки 4 и 6 месяцев недоступны.

## Properties

### id

> **id**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:394](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L394)

Идентификатор способа оплаты

***

### saved

> **saved**: `boolean`

Defined in: [src/types/payments/paymentMethod.type.ts:396](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L396)

Сохранённый способ оплаты позволяет проводить безакцептные списания

***

### status?

> `optional` **status?**: `"active"` \| `"inactive"`

Defined in: [src/types/payments/paymentMethod.type.ts:398](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L398)

Статус способа оплаты

***

### type

> **type**: [`sber_bnpl`](../enumerations/PaymentMethodsEnum.md#sber_bnpl)

Defined in: [src/types/payments/paymentMethod.type.ts:392](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L392)
