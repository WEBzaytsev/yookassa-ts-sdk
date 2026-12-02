[**YooKassa SDK API Reference**](../README.md)

***

[YooKassa SDK API Reference](../README.md) / DateFilter

# Type Alias: DateFilter

> **DateFilter** = `object`

Defined in: [src/types/api.types.ts:7](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L7)

Фильтр по времени. Формат ISO 8601. Пример: `created_at.gte=2018-07-18T10:51:18.139Z`

## Properties

### gt?

> `optional` **gt?**: `string`

Defined in: [src/types/api.types.ts:11](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L11)

Позже указанного момента

***

### gte?

> `optional` **gte?**: `string`

Defined in: [src/types/api.types.ts:9](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L9)

Не раньше указанного момента (включительно)

***

### lt?

> `optional` **lt?**: `string`

Defined in: [src/types/api.types.ts:15](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L15)

Раньше указанного момента

***

### lte?

> `optional` **lte?**: `string`

Defined in: [src/types/api.types.ts:13](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/api.types.ts#L13)

Не позже указанного момента (включительно)
