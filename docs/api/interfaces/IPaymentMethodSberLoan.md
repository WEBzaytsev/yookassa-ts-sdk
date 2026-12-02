[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / IPaymentMethodSberLoan

# Interface: IPaymentMethodSberLoan

Defined in: [src/types/payments/paymentMethod.type.ts:340](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L340)

«Покупки в кредит» от Сбербанка

## Remarks

Вернуть платёж можно только в течение **180 дней** с момента создания (с 22 мая 2026 г., включая ранее созданные платежи).

## Extends

- `IGeneralPayMethod`

## Properties

### discount\_amount?

> `optional` **discount\_amount?**: [`IAmount`](IAmount.md)

Defined in: [src/types/payments/paymentMethod.type.ts:343](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L343)

Сумма скидки для рассрочки. Есть у платежей в статусе `waiting_for_capture` и `succeeded`, если пользователь выбрал рассрочку

***

### id

> **id**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:221](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L221)

Идентификатор способа оплаты

#### Inherited from

`IGeneralPayMethod.id`

***

### loan\_option?

> `optional` **loan\_option?**: `` `installments_${number}` `` \| `"loan"`

Defined in: [src/types/payments/paymentMethod.type.ts:351](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L351)

Тариф кредита, который пользователь выбрал при оплате.

Возможные значения:
- `loan` — кредит;
- `installments_XX` — рассрочка, где `XX` — число месяцев (например, `installments_3` — 3 месяца).
Есть у платежей в статусе `waiting_for_capture` и `succeeded`.

***

### saved

> **saved**: `boolean`

Defined in: [src/types/payments/paymentMethod.type.ts:223](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L223)

Сохранённый способ оплаты позволяет проводить [безакцептные списания](https://yookassa.ru/developers/payment-acceptance/scenario-extensions/recurring-payments)

#### Inherited from

`IGeneralPayMethod.saved`

***

### suspended\_until?

> `optional` **suspended\_until?**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:353](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L353)

Окончание периода охлаждения кредита или рассрочки (UTC, ISO 8601)

***

### title?

> `optional` **title?**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:225](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L225)

Название способа оплаты

#### Inherited from

`IGeneralPayMethod.title`

***

### type

> **type**: [`sber_loan`](../enumerations/PaymentMethodsEnum.md#sber_loan)

Defined in: [src/types/payments/paymentMethod.type.ts:341](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L341)

#### Overrides

`IGeneralPayMethod.type`
