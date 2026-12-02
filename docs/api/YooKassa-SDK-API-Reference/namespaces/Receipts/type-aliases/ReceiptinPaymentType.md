[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Receipts](../README.md) / ReceiptinPaymentType

# Type Alias: ReceiptinPaymentType

> **ReceiptinPaymentType** = `Partial`\<`Pick`\<[`CreateReceiptType`](CreateReceiptType.md), `"customer"` \| `"tax_system_code"` \| `"receipt_industry_details"` \| `"receipt_operational_details"` \| `"timezone"` \| `"internet"` \| `"fiscalization_process_options"`\>\> & `object`

Defined in: [src/types/receipt/receipt.type.ts:145](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/receipt/receipt.type.ts#L145)

Данные для чека при создании платежа. Передавайте, если:
- компания или ИП и оплата по 54-ФЗ через [Чеки ЮKassa](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/yoomoney/basics);
- компания или ИП, [сторонняя касса](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/basics) — сценарии [Платёж и чек одновременно](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/basics#payment-and-receipt) или [Сначала чек, потом платёж](https://yookassa.ru/developers/payment-acceptance/receipts/54fz/other-services/basics#payment-after-receipt);
- самозанятый — [автоотправка чеков](https://yookassa.ru/developers/payment-acceptance/receipts/self-employed/basics).

## Type Declaration

### items

> **items**: [`Item`](../../Items/interfaces/Item.md)[]

Товары в чеке платежа или возврата
