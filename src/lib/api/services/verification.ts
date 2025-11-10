import { apiClient } from '../client'

/**
 * Verification Service
 * Handles document verification, AI predictions, and QR code operations
 */

export interface VerifyDocumentRequest {
  documentId: string
  documentType?: string
  metadata?: Record<string, any>
}

export interface VerifyDocumentResponse {
  verified: boolean
  confidence: number
  documentId: string
  details?: {
    type: string
    validity: boolean
    expirationDate?: string
    issuer?: string
  }
  errors?: string[]
  timestamp: string
}

export interface GenerateQRRequest {
  documentId: string
  data?: Record<string, any>
}

export interface GenerateQRResponse {
  qrCode: string // Base64 encoded QR code image
  qrData: string // Data encoded in QR code
  documentId: string
  expiresAt?: string
}

export interface ScanQRRequest {
  qrData: string
}

export interface ScanQRResponse {
  valid: boolean
  documentId: string
  documentData?: Record<string, any>
  scannedAt: string
  error?: string
}

export interface AIPredictionRequest {
  documentId: string
  model?: string
}

export interface AIPredictionResponse {
  prediction: {
    type: string
    confidence: number
    fields: Record<string, any>
  }
  documentId: string
  processedAt: string
}

class VerificationService {
  /**
   * Verify a document
   */
  async verifyDocument(data: VerifyDocumentRequest): Promise<VerifyDocumentResponse> {
    try {
      const response = await apiClient.post<VerifyDocumentResponse>(
        '/api/v1/verification/verify',
        data
      )
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to verify document')
    }
  }

  /**
   * Get AI prediction for a document
   */
  async predictDocument(data: AIPredictionRequest): Promise<AIPredictionResponse> {
    try {
      const response = await apiClient.post<AIPredictionResponse>(
        '/api/v1/verification/predict',
        data
      )
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to get AI prediction')
    }
  }

  /**
   * Generate QR code for a document
   */
  async generateQRCode(data: GenerateQRRequest): Promise<GenerateQRResponse> {
    try {
      const response = await apiClient.post<GenerateQRResponse>(
        '/api/v1/verification/qr/generate',
        data
      )
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to generate QR code')
    }
  }

  /**
   * Scan and verify QR code
   */
  async scanQRCode(data: ScanQRRequest): Promise<ScanQRResponse> {
    try {
      const response = await apiClient.post<ScanQRResponse>(
        '/api/v1/verification/qr/scan',
        data
      )
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to scan QR code')
    }
  }
}

// Export singleton instance
export const verificationService = new VerificationService()

