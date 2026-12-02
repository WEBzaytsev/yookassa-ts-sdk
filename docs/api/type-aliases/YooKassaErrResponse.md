[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / YooKassaErrResponse

# Type Alias: YooKassaErrResponse

> **YooKassaErrResponse** = `object`

Defined in: [src/types/api.types.ts:81](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L81)

## Properties

### code

> **code**: `string`

Defined in: [src/types/api.types.ts:84](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L84)

***

### description

> **description**: `string`

Defined in: [src/types/api.types.ts:85](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L85)

***

### id

> **id**: `string`

Defined in: [src/types/api.types.ts:83](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L83)

***

### reason?

> `optional` **reason?**: `string`

Defined in: [src/types/api.types.ts:90](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L90)

Дополнительная причина отказа при `code: 'refusal'`.
Возвращается при нарушении правил бизнес-логики.

***

### type

> **type**: `"error"`

Defined in: [src/types/api.types.ts:82](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L82)
