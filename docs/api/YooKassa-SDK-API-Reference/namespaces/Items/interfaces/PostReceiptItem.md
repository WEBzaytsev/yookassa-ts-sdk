[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Items](../README.md) / PostReceiptItem

# Interface: PostReceiptItem

Defined in: [src/types/receipt/item.type.ts:262](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L262)

Позиция отдельного чека, создаваемого через `POST /receipts`

## Extends

- [`Item`](Item.md)

## Properties

### additional\_payment\_subject\_props?

> `optional` **additional\_payment\_subject\_props?**: `string`

Defined in: [src/types/receipt/item.type.ts:264](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L264)

Дополнительный реквизит предмета расчёта (тег 54 ФЗ — 1191)

***

### agent\_type?

> `optional` **agent\_type?**: `"banking_payment_agent"` \| `"banking_payment_subagent"` \| `"payment_agent"` \| `"payment_subagent"` \| `"attorney"` \| `"commissioner"` \| `"agent"`

Defined in: [src/types/receipt/item.type.ts:223](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L223)

Тип посредника, реализующего товар или услугу. Обязателен с ФФД 1.1.
[Перечень значений](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/parameters-values#agent-type).
Для касс на ФФД 1.1+ по сценарию [Сначала платёж, потом чек](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/basics#receipt-after-payment)

#### Inherited from

[`Item`](Item.md).[`agent_type`](Item.md#agent_type)

***

### amount

> **amount**: [`IAmount`](../../../../interfaces/IAmount.md)

Defined in: [src/types/receipt/item.type.ts:142](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L142)

Цена товара (тег 54 ФЗ — 1079)

#### Inherited from

[`Item`](Item.md).[`amount`](Item.md#amount)

***

### country\_of\_origin\_code?

> `optional` **country\_of\_origin\_code?**: `string`

Defined in: [src/types/receipt/item.type.ts:203](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L203)

Код страны происхождения по [ОК (МК (ИСО 3166) 004-97) 025-2001](http://docs.cntd.ru/document/842501280).

Тег 54 ФЗ — 1230.

Пример: `RU`.

Для касс Orange Data, Кит Инвест.

#### Inherited from

[`Item`](Item.md).[`country_of_origin_code`](Item.md#country_of_origin_code)

***

### customs\_declaration\_number?

> `optional` **customs\_declaration\_number?**: `string`

Defined in: [src/types/receipt/item.type.ts:210](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L210)

Номер таможенной декларации (1–32 символа).

Тег 54 ФЗ — 1231.

Для касс Orange Data, Кит Инвест.

#### Inherited from

[`Item`](Item.md).[`customs_declaration_number`](Item.md#customs_declaration_number)

***

### description

> **description**: `string`

Defined in: [src/types/receipt/item.type.ts:140](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L140)

Название товара (1–128 символов). Тег 54 ФЗ — 1030

#### Inherited from

[`Item`](Item.md).[`description`](Item.md#description)

***

### excise?

> `optional` **excise?**: `string`

Defined in: [src/types/receipt/item.type.ts:215](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L215)

Сумма акциза с копейками (тег 54 ФЗ — 1229). До 2 знаков после точки.

Для касс Orange Data, Кит Инвест.

#### Inherited from

[`Item`](Item.md).[`excise`](Item.md#excise)

***

### mark\_code\_info?

> `optional` **mark\_code\_info?**: [`MarkCodeInfo`](MarkCodeInfo.md)

Defined in: [src/types/receipt/item.type.ts:245](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L245)

Код товара (тег 54 ФЗ — 1163).

Обязателен, если одновременно:
- Чеки ЮKassa или касса на ФФД 1.2;
- товар подлежит маркировке.

Заполните хотя бы одно поле.

#### Inherited from

[`Item`](Item.md).[`mark_code_info`](Item.md#mark_code_info)

***

### mark\_mode?

> `optional` **mark\_mode?**: `"0"`

Defined in: [src/types/receipt/item.type.ts:254](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L254)

Режим обработки кода маркировки (тег 54 ФЗ — 2102).

Обязателен, если одновременно:
- Чеки ЮKassa или касса Атол Онлайн / BusinessRu на ФФД 1.2;
- товар подлежит маркировке.

Передавайте `0`.

#### Inherited from

[`Item`](Item.md).[`mark_mode`](Item.md#mark_mode)

***

### mark\_quantity?

> `optional` **mark\_quantity?**: `MarkQuantity`

Defined in: [src/types/receipt/item.type.ts:178](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L178)

Дробное количество маркированного товара (тег 54 ФЗ — 1291).

Обязателен, если одновременно:
- Чеки ЮKassa или касса на ФФД 1.2;
- товар подлежит маркировке;
- `measure` = `piece`.

Пример: карандаши продаёте поштучно, в упаковке 100 шт. с одним кодом маркировки — `numerator`: 1, `denominator`: 100.

#### Inherited from

[`Item`](Item.md).[`mark_quantity`](Item.md#mark_quantity)

***

### measure?

> `optional` **measure?**: `"piece"` \| `"gram"` \| `"kilogram"` \| `"ton"` \| `"centimeter"` \| `"decimeter"` \| `"meter"` \| `"square_centimeter"` \| `"square_decimeter"` \| `"square_meter"` \| `"milliliter"` \| `"liter"` \| `"cubic_meter"` \| `"kilowatt_hour"` \| `"gigacalorie"` \| `"day"` \| `"hour"` \| `"minute"` \| `"second"` \| `"kilobyte"` \| `"megabyte"` \| `"gigabyte"` \| `"terabyte"` \| `"another"`

Defined in: [src/types/receipt/item.type.ts:167](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L167)

Мера количества (тег 54 ФЗ — 2108) — единица измерения: штуки, граммы и т. д.

Обязателен для Чеков ЮKassa или касс на ФФД 1.2.

Значения:
- [Чеки ЮKassa](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/yoomoney/parameters-values#measure)
- [сторонние кассы](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/parameters-values#measure)

#### Inherited from

[`Item`](Item.md).[`measure`](Item.md#measure)

***

### payment\_mode?

> `optional` **payment\_mode?**: [`PaymentMode`](../type-aliases/PaymentMode.md)

Defined in: [src/types/receipt/item.type.ts:194](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L194)

Признак способа расчёта (тег 54 ФЗ — 1214) — тип оплаты и факт передачи товара.

Пример: покупатель полностью оплатил и сразу получил товар — передайте `full_payment`.

Значения:
- [Чеки ЮKassa](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/yoomoney/parameters-values#payment-mode)
- [сторонние кассы](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/parameters-values#payment-mode)

#### Inherited from

[`Item`](Item.md).[`payment_mode`](Item.md#payment_mode)

***

### payment\_subject?

> `optional` **payment\_subject?**: `"another"` \| `"commodity"` \| `"excise"` \| `"job"` \| `"service"` \| `"gambling_bet"` \| `"gambling_prize"` \| `"lottery"` \| `"lottery_prize"` \| `"intellectual_activity"` \| `"payment"` \| `"agent_commission"` \| `"composite"` \| `"property_right"` \| `"non_operating_gain"` \| `"insurance_premium"` \| `"sales_tax"` \| `"resort_fee"` \| `"marked"` \| `"non_marked"` \| `"marked_excise"` \| `"non_marked_excise"` \| `"fine"` \| `"tax"` \| `"lien"` \| `"cost"` \| `"casino"` \| `"agent_withdrawals"` \| `"pension_insurance_without_payouts"` \| `"pension_insurance_with_payouts"` \| `"health_insurance_without_payouts"` \| `"health_insurance_with_payouts"` \| `"health_insurance"`

Defined in: [src/types/receipt/item.type.ts:185](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L185)

Признак предмета расчёта (тег 54 ФЗ — 1212) — за что принимаете оплату: товар, услуга и т. д.

Значения:
- [Чеки ЮKassa](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/yoomoney/parameters-values#payment-subject)
- [сторонние кассы](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/parameters-values#payment-subject)

#### Inherited from

[`Item`](Item.md).[`payment_subject`](Item.md#payment_subject)

***

### payment\_subject\_industry\_details?

> `optional` **payment\_subject\_industry\_details?**: [`PaymentSubjectIndustryDetails`](PaymentSubjectIndustryDetails.md)[]

Defined in: [src/types/receipt/item.type.ts:258](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L258)

Отраслевой реквизит предмета расчёта (тег 54 ФЗ — 1260). Для Чеков ЮKassa или касс на ФФД 1.2

#### Inherited from

[`Item`](Item.md).[`payment_subject_industry_details`](Item.md#payment_subject_industry_details)

***

### planned\_status?

> `optional` **planned\_status?**: `number`

Defined in: [src/types/receipt/item.type.ts:236](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L236)

Планируемый статус товара (тег 54 ФЗ — 2003)

#### Inherited from

[`Item`](Item.md).[`planned_status`](Item.md#planned_status)

***

### product\_code?

> `optional` **product\_code?**: `string`

Defined in: [src/types/receipt/item.type.ts:234](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L234)

Код товара (тег 54 ФЗ — 1162) — уникальный номер экземпляра при маркировке.

Формат: hex с пробелами, до 32 байт.

Обязателен, если одновременно:
- касса на ФФД 1.05+;
- товар подлежит маркировке.

Пример: `00 00 00 01 00 21 FA 41 00 23 05 41 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 12 00 AB 00`.

#### Inherited from

[`Item`](Item.md).[`product_code`](Item.md#product_code)

***

### quantity

> **quantity**: `number`

Defined in: [src/types/receipt/item.type.ts:158](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L158)

Количество товара (тег 54 ФЗ — 1023).

Чеки по 54-ФЗ: целое или дробное число, разделитель — точка. Максимум и точность зависят от модели кассы.

Чеки ЮKassa: до 99999.999, не более 3 знаков после точки.

Самозанятые: только целые положительные числа. Пример: `1`.

#### Inherited from

[`Item`](Item.md).[`quantity`](Item.md#quantity)

***

### supplier?

> `optional` **supplier?**: [`Supplier`](../type-aliases/Supplier.md)

Defined in: [src/types/receipt/item.type.ts:217](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L217)

Поставщик товара или услуги (тег 54 ФЗ — 1224). Для сценария «Сначала платёж, потом чек»

#### Inherited from

[`Item`](Item.md).[`supplier`](Item.md#supplier)

***

### vat\_code

> **vat\_code**: `number`

Defined in: [src/types/receipt/item.type.ts:150](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/item.type.ts#L150)

Ставка НДС (тег 54 ФЗ — 1199).

Чеки по 54-ФЗ — значения:
- [Чеки ЮKassa](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/yoomoney/parameters-values#vat-codes)
- [сторонние кассы](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/parameters-values#vat-codes)
- самозанятые — всегда `1`

#### Inherited from

[`Item`](Item.md).[`vat_code`](Item.md#vat_code)
