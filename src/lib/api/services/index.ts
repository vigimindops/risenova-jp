/**
 * API Services Index
 * Central export point for all API services
 */

export { authService, type LoginCredentials, type RegisterData, type AuthResponse, type User } from './auth'
export { documentsService, type DocumentUploadResponse, type DocumentStatus, type ProcessDocumentResponse } from './documents'
export {
  verificationService,
  type VerifyDocumentRequest,
  type VerifyDocumentResponse,
  type GenerateQRRequest,
  type GenerateQRResponse,
  type ScanQRRequest,
  type ScanQRResponse,
  type AIPredictionRequest,
  type AIPredictionResponse,
} from './verification'

