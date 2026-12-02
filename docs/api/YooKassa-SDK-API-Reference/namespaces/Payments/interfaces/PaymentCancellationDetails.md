[**YooKassa SDK API Reference**](../../../../README.md)

***

[YooKassa SDK API Reference](../../../../README.md) / [Payments](../README.md) / PaymentCancellationDetails

# Interface: PaymentCancellationDetails

Defined in: [src/types/payments/payment.type.ts:59](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L59)

Комментарий к `canceled`: кто и почему отменил.

## See

[Неуспешные платежи](https://yookassa.ru/developers/payment-acceptance/after-the-payment/declined-payments)

## Properties

### party

> **party**: `"yoo_money"` \| `"merchant"` \| `"payment_network"`

Defined in: [src/types/payments/payment.type.ts:65](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L65)

Инициатор отмены: `yoo_money`, `payment_network`, `merchant`.

#### See

[Инициаторы отмены](https://yookassa.ru/developers/payment-acceptance/after-the-payment/declined-payments#cancellation-details-party)

***

### reason

> **reason**: `"3d_secure_failed"` \| `"call_issuer"` \| `"canceled_by_merchant"` \| `"card_expired"` \| `"country_forbidden"` \| `"deal_expired"` \| `"expired_on_capture"` \| `"expired_on_confirmation"` \| `"fraud_suspected"` \| `"general_decline"` \| `"identification_required"` \| `"insufficient_funds"` \| `"internal_timeout"` \| `"invalid_card_number"` \| `"invalid_csc"` \| `"issuer_unavailable"` \| `"loan_declined"` \| `"loan_application_expired"` \| `"loan_declined_by_payer"` \| `"payment_method_limit_exceeded"` \| `"payment_method_restricted"` \| `"permission_revoked"` \| `"unsupported_mobile_operator"`

Defined in: [src/types/payments/payment.type.ts:71](https://github.com/WEBzaytsev/yookassa-ts-sdk/blob/a1fda65bea45526ae71ff5fdf72f9aea54e0da46/src/types/payments/payment.type.ts#L71)

Причина отмены.

#### See

[Причины](https://yookassa.ru/developers/payment-acceptance/after-the-payment/declined-payments#cancellation-details-reason)
