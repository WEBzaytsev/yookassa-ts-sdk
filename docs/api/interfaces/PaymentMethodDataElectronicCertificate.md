[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / PaymentMethodDataElectronicCertificate

# Interface: PaymentMethodDataElectronicCertificate

Defined in: [src/types/payments/paymentMethod.type.ts:545](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L545)

Данные для оплаты по электронному сертификату

## Properties

### articles?

> `optional` **articles?**: [`ElectronicCertificateArticle`](ElectronicCertificateArticle.md)[]

Defined in: [src/types/payments/paymentMethod.type.ts:549](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L549)

***

### card?

> `optional` **card?**: `object`

Defined in: [src/types/payments/paymentMethod.type.ts:547](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L547)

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

### electronic\_certificate?

> `optional` **electronic\_certificate?**: [`ElectronicCertificatePayment`](ElectronicCertificatePayment.md)

Defined in: [src/types/payments/paymentMethod.type.ts:548](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L548)

***

### type

> **type**: `"electronic_certificate"`

Defined in: [src/types/payments/paymentMethod.type.ts:546](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/paymentMethod.type.ts#L546)
