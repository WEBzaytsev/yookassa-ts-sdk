import type { IAmount } from './general.types'

export interface MarkCodeVerificationInfo {
    gs_1m: string
}

export interface MarkCodeVerificationRequestItem {
    mark_code_info: MarkCodeVerificationInfo
    product_group?: number
    price?: IAmount
}

export interface MarkCodeVerificationRequest {
    items: MarkCodeVerificationRequestItem[]
}

export type MarkCodeVerificationStatus = 'succeeded' | 'canceled'
export type MarkCodeVerificationDecision = 'allowed' | 'prohibited'
export type MarkCodeVerificationError = 'mark_code_not_found' | 'invalid_mark_code' | 'general_error'
export type MarkCodePackageType = 'unit' | 'group' | 'bundle' | 'set'
export type MarkCodeTrackingStatus = 'enabled' | 'disabled'
export type MarkCodeSaleStatus = 'sold' | 'not_sold'
export type MarkCodeGrayZoneStatus = 'in_gray_zone' | 'not_in_gray_zone'
export type MarkCodeBlockingStatus = 'blocked' | 'not_blocked'
export type MarkCodeBlockingAuthority = 'fns' | 'rar' | 'rshn' | 'rpn' | 'mvd' | 'rzn' | 'fts'

export interface MarkCodeVerificationDetails {
    request_id: string
    request_timestamp: string
}

export interface MarkCodeBlockingDetails {
    status?: MarkCodeBlockingStatus
    authorities?: MarkCodeBlockingAuthority[]
}

export interface MarkCodeProductDetails {
    cis?: string
    gtin?: string
    product_groups?: number[]
    expires_at?: string
    expired_at?: string
    produced_at?: string
    producer_inn?: string
    package_type?: MarkCodePackageType
    tracking_status?: MarkCodeTrackingStatus
    sale_status?: MarkCodeSaleStatus
    gray_zone_status?: MarkCodeGrayZoneStatus
    blocking_details?: MarkCodeBlockingDetails
}

export interface MarkCodeVerificationResult {
    decision: MarkCodeVerificationDecision
    verification_details?: MarkCodeVerificationDetails
    product_details?: MarkCodeProductDetails
    error?: MarkCodeVerificationError
}

export interface MarkCodeVerificationResultItem extends MarkCodeVerificationRequestItem {
    result: MarkCodeVerificationResult
}

export interface MarkCodeVerificationCancellationDetails {
    party: 'yoo_money'
    reason: 'mark_code_verification_expired' | 'general_decline'
}

export interface MarkCodeVerification {
    id: string
    status: MarkCodeVerificationStatus
    items?: MarkCodeVerificationResultItem[]
    created_at: string
    cancellation_details?: MarkCodeVerificationCancellationDetails
}
