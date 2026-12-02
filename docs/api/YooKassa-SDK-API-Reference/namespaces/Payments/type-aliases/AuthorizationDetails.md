[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Payments](../README.md) / AuthorizationDetails

# Type Alias: AuthorizationDetails

> **AuthorizationDetails** = `object`

Defined in: [src/types/payments/payment.type.ts:30](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L30)

Авторизация при оплате картой, Mir Pay, SberPay, T-Pay.

## Properties

### auth\_code?

> `optional` **auth\_code?**: `string`

Defined in: [src/types/payments/payment.type.ts:36](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L36)

Код авторизации эмитента. Пример: `062467`

***

### rrn?

> `optional` **rrn?**: `string`

Defined in: [src/types/payments/payment.type.ts:34](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L34)

RRN — ID транзакции у эмитента. Пример: `603668680243`

***

### three\_d\_secure

> **three\_d\_secure**: `object`

Defined in: [src/types/payments/payment.type.ts:38](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L38)

Результат 3-D Secure

#### applied

> **applied**: `boolean`

Показ формы 3-D Secure: `true` — показана, `false` — без аутентификации
