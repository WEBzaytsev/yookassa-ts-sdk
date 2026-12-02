[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / ElectronicCertificateRefundMethod

# Type Alias: ElectronicCertificateRefundMethod

> **ElectronicCertificateRefundMethod** = `IRefundMethodGeneral` & `object`

Defined in: [src/types/refunds/refundMethod.type.ts:39](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/refunds/refundMethod.type.ts#L39)

## Type Declaration

### articles

> **articles**: `IArticle`[]

Корзина возврата — товары, оплаченные электронным сертификатом.
Есть при оплате на готовой странице ЮKassa

### electronic\_certificate?

> `optional` **electronic\_certificate?**: `IElectronicCertificate`

Данные ФЭС НСПК для возврата на сертификат

### type

> **type**: `"electronic_certificate"`
