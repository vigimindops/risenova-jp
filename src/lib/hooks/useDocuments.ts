import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { documentsService, type DocumentStatus, type DocumentUploadResponse } from '@/lib/api/services/documents'
import { useToast } from '@/hooks/use-toast'

export function useDocuments() {
  return useQuery({
    queryKey: ['documents'],
    queryFn: () => documentsService.getDocuments(),
  })
}

export function useDocumentStatus(documentId: string) {
  return useQuery({
    queryKey: ['documents', documentId, 'status'],
    queryFn: () => documentsService.getDocumentStatus(documentId),
    enabled: !!documentId,
    refetchInterval: 5000, // Refetch every 5 seconds for status updates
  })
}

export function useUploadDocument() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (file: File) => documentsService.uploadDocument(file),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['documents'] })
      toast({
        title: 'Document Uploaded',
        description: 'Your document has been uploaded successfully.',
        variant: 'success',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Upload Failed',
        description: error.message || 'Failed to upload document. Please try again.',
        variant: 'destructive',
      })
    },
  })
}

export function useProcessDocument() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (documentId: string) => documentsService.processDocument(documentId),
    onSuccess: (data, documentId) => {
      queryClient.invalidateQueries({ queryKey: ['documents'] })
      queryClient.invalidateQueries({ queryKey: ['documents', documentId, 'status'] })
      toast({
        title: 'Processing Started',
        description: 'Your document is being processed.',
        variant: 'success',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Processing Failed',
        description: error.message || 'Failed to process document. Please try again.',
        variant: 'destructive',
      })
    },
  })
}

export function useDownloadDocument() {
  const { toast } = useToast()

  return useMutation({
    mutationFn: async (documentId: string) => {
      const blob = await documentsService.downloadDocument(documentId)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `document-${documentId}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    },
    onError: (error: any) => {
      toast({
        title: 'Download Failed',
        description: error.message || 'Failed to download document. Please try again.',
        variant: 'destructive',
      })
    },
  })
}

