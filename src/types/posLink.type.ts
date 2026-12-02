import type { Payments } from './payments/payment.type'

export type PosLinkStatus = 'active' | 'inactive'
export type PosLinkType = 'nspk'

export interface PosLinkRecipient {
    gateway_id: string
}

export interface PosLinkLastPayment {
    id: string
    status: Payments.PaymentStatus
}

export interface PosLinkInfo {
    id: string
    status: PosLinkStatus
    type: PosLinkType
    recipient: PosLinkRecipient
    provider_pos_link_id: string
    payment?: PosLinkLastPayment
}

export interface PosLinkList {
    type: 'list'
    items: PosLinkInfo[]
    next_cursor?: string
}

export interface GetPosLinkListFilter {
    provider_pos_link_id?: string
    recipient?: { gateway_id?: string }
    limit?: number
    cursor?: string
}

export interface CreatePosLinkRequest {
    recipient: PosLinkRecipient
    pos_link_data: {
        link: string
    }
}

export interface ChangePosLinkRecipientRequest {
    recipient: PosLinkRecipient
}

export interface PosLinkPaymentData {
    id: string
    expires_at: string
}
