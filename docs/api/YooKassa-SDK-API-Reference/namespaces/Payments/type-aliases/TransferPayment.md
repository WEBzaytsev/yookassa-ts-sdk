[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Payments](../README.md) / TransferPayment

# Type Alias: TransferPayment

> **TransferPayment** = `Pick`\<[`IPayment`](../interfaces/IPayment.md), `"amount"` \| `"description"` \| `"metadata"`\> & `object`

Defined in: [src/types/payments/payment.type.ts:74](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L74)

Распределение денег между магазинами

## Type Declaration

### account\_id

> **account\_id**: `string`

ID магазина-получателя. См. [Продавцы](https://yookassa.ru/my/marketplace/sellers) в ЛК (shopId)

### platform\_fee\_amount

> **platform\_fee\_amount**: [`IAmount`](../../../../interfaces/IAmount.md)

Комиссия платформы, удерживаемая с магазина

### status

> **status**: [`PaymentStatus`](PaymentStatus.md)

Статус распределения: `pending`, `waiting_for_capture`, `succeeded`, `canceled`
