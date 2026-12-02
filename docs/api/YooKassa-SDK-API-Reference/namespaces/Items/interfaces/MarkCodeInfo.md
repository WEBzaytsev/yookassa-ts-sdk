[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Items](../README.md) / MarkCodeInfo

# Interface: MarkCodeInfo

Defined in: [src/types/receipt/item.type.ts:36](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L36)

Код товара (тег 54 ФЗ — 1163).

Обязателен, если одновременно:
- Чеки ЮKassa или касса на ФФД 1.2;
- товар подлежит маркировке.

Заполните хотя бы одно поле.

## Properties

### ean\_13?

> `optional` **ean\_13?**: `string`

Defined in: [src/types/receipt/item.type.ts:48](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L48)

Код товара в формате EAN-13 (тег 54 ФЗ — 1302)

***

### ean\_8?

> `optional` **ean\_8?**: `string`

Defined in: [src/types/receipt/item.type.ts:46](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L46)

Код товара в формате EAN-8 (тег 54 ФЗ — 1301)

***

### egais\_20?

> `optional` **egais\_20?**: `string`

Defined in: [src/types/receipt/item.type.ts:63](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L63)

Код товара в формате ЕГАИС-2.0 (тег 54 ФЗ — 1308)

***

### egais\_30?

> `optional` **egais\_30?**: `string`

Defined in: [src/types/receipt/item.type.ts:65](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L65)

Код товара в формате ЕГАИС-3.0 (тег 54 ФЗ — 1309)

***

### fur?

> `optional` **fur?**: `string`

Defined in: [src/types/receipt/item.type.ts:61](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L61)

КИЗ мехового изделия (тег 54 ФЗ — 1307)

***

### gs\_10?

> `optional` **gs\_10?**: `string`

Defined in: [src/types/receipt/item.type.ts:55](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L55)

Код товара в формате GS1.0 (тег 54 ФЗ — 1304).

Для касс Orange Data, aQsi, Кит Инвест.

***

### gs\_1m?

> `optional` **gs\_1m?**: `string`

Defined in: [src/types/receipt/item.type.ts:57](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L57)

Код товара в формате GS1.M (тег 54 ФЗ — 1305)

***

### itf\_14?

> `optional` **itf\_14?**: `string`

Defined in: [src/types/receipt/item.type.ts:50](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L50)

Код товара в формате ITF-14 (тег 54 ФЗ — 1303)

***

### mark\_code\_raw?

> `optional` **mark\_code\_raw?**: `string`

Defined in: [src/types/receipt/item.type.ts:42](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L42)

Код товара, как прочитал сканер (тег 54 ФЗ — 2000).
Для кассы Orange Data.

Пример: `010460406000590021N4N57RTCBUZTQ\u001d2403054002410161218\u001d1424010191ffd0\u001g92tIAF/YVpU4roQS3M/m4z78yFq0nc/WsSmLeX6QkF/YVWwy5IMYAeiQ91Xa2m/fFSJcOkb2N+uUUtfr4n0mOX0Q==`

***

### short?

> `optional` **short?**: `string`

Defined in: [src/types/receipt/item.type.ts:59](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L59)

Код товара — короткий код маркировки (тег 54 ФЗ — 1306)

***

### unknown?

> `optional` **unknown?**: `string`

Defined in: [src/types/receipt/item.type.ts:44](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L44)

Нераспознанный код товара (тег 54 ФЗ — 1300)
