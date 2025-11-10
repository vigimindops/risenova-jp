import { apiClient } from '../client'

/**
 * Documents Service
 * Handles document upload, processing, and status tracking
 */

export interface DocumentUploadResponse {
  id: string
  filename: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  uploadedAt: string
  message?: string
}

export interface DocumentStatus {
  id: string
  filename: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress?: number
  uploadedAt: string
  processedAt?: string
  error?: string
  downloadUrl?: string
}

export interface ProcessDocumentResponse {
  id: string
  status: 'processing' | 'completed' | 'failed'
  message?: string
  downloadUrl?: string
}

class DocumentsService {
  /**
   * Upload a document
   */
  async uploadDocument(file: File, metadata?: Record<string, any>): Promise<DocumentUploadResponse> {
    try {
      const response = await apiClient.uploadFile<DocumentUploadResponse>(
        '/api/v1/documents/upload',
        file,
        metadata
      )
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to upload document')
    }
  }

  /**
   * Get document status
   */
  async getDocumentStatus(documentId: string): Promise<DocumentStatus> {
    try {
      const response = await apiClient.get<DocumentStatus>(
        `/api/v1/documents/${documentId}/status`
      )
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to get document status')
    }
  }

  /**
   * Process a document
   */
  async processDocument(documentId: string): Promise<ProcessDocumentResponse> {
    try {
      const response = await apiClient.post<ProcessDocumentResponse>(
        `/api/v1/documents/${documentId}/process`
      )
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to process document')
    }
  }

  /**
   * Download a processed document
   */
  async downloadDocument(documentId: string): Promise<Blob> {
    try {
      const response = await apiClient.getInstance().get(
        `/api/v1/documents/${documentId}/download`,
        {
          responseType: 'blob',
        }
      )
      return response.data
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to download document')
    }
  }

  /**
   * Get all documents for current user
   */
  async getDocuments(): Promise<DocumentStatus[]> {
    try {
      const response = await apiClient.get<DocumentStatus[]>('/api/v1/documents')
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to get documents')
    }
  }
}

// Export singleton instance
export const documentsService = new DocumentsService()

