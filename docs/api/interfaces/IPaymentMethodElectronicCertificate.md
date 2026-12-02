[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / IPaymentMethodElectronicCertificate

# Interface: IPaymentMethodElectronicCertificate

Defined in: [src/types/payments/paymentMethod.type.ts:376](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L376)

Оплата по электронному сертификату

## Extends

- `IGeneralPayMethod`

## Properties

### articles?

> `optional` **articles?**: [`ElectronicCertificateApprovedArticle`](ElectronicCertificateApprovedArticle.md)[]

Defined in: [src/types/payments/paymentMethod.type.ts:380](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L380)

***

### card?

> `optional` **card?**: [`IBankCardData`](IBankCardData.md)

Defined in: [src/types/payments/paymentMethod.type.ts:378](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L378)

***

### electronic\_certificate?

> `optional` **electronic\_certificate?**: [`ElectronicCertificatePayment`](ElectronicCertificatePayment.md)

Defined in: [src/types/payments/paymentMethod.type.ts:379](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L379)

***

### id

> **id**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:221](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L221)

Идентификатор способа оплаты

#### Inherited from

`IGeneralPayMethod.id`

***

### saved

> **saved**: `boolean`

Defined in: [src/types/payments/paymentMethod.type.ts:223](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L223)

Сохранённый способ оплаты позволяет проводить [безакцептные списания](https://yookassa.ru/developers/payment-acceptance/scenario-extensions/recurring-payments)

#### Inherited from

`IGeneralPayMethod.saved`

***

### title?

> `optional` **title?**: `string`

Defined in: [src/types/payments/paymentMethod.type.ts:225](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L225)

Название способа оплаты

#### Inherited from

`IGeneralPayMethod.title`

***

### type

> **type**: [`electronic_certificate`](../enumerations/PaymentMethodsEnum.md#electronic_certificate)

Defined in: [src/types/payments/paymentMethod.type.ts:377](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L377)

#### Overrides

`IGeneralPayMethod.type`
