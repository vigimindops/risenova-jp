import { useMutation, useQuery } from '@tanstack/react-query'
import {
  verificationService,
  type VerifyDocumentRequest,
  type VerifyDocumentResponse,
  type GenerateQRResponse,
} from '@/lib/api/services/verification'
import { useToast } from '@/hooks/use-toast'

export function useVerifyDocument() {
  const { toast } = useToast()

  return useMutation({
    mutationFn: (request: VerifyDocumentRequest) => verificationService.verifyDocument(request),
    onSuccess: (data) => {
      if (data.verified) {
        toast({
          title: 'Verification Successful',
          description: `Document verified with ${(data.confidence * 100).toFixed(1)}% confidence.`,
          variant: 'success',
        })
      } else {
        toast({
          title: 'Verification Failed',
          description: data.errors?.join(', ') || 'Document verification failed.',
          variant: 'destructive',
        })
      }
    },
    onError: (error: any) => {
      toast({
        title: 'Verification Error',
        description: error.message || 'Failed to verify document. Please try again.',
        variant: 'destructive',
      })
    },
  })
}

export function useGenerateQRCode() {
  const { toast } = useToast()

  return useMutation({
    mutationFn: (documentId: string) => verificationService.generateQRCode({ documentId }),
    onSuccess: (data) => {
      toast({
        title: 'QR Code Generated',
        description: 'QR code has been generated successfully.',
        variant: 'success',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Generation Failed',
        description: error.message || 'Failed to generate QR code. Please try again.',
        variant: 'destructive',
      })
    },
  })
}

export function useScanQRCode() {
  const { toast } = useToast()

  return useMutation({
    mutationFn: (qrCode: string) => verificationService.scanQRCode({ qrData: qrCode }),
    onSuccess: (data) => {
      if (data.valid) {
        toast({
          title: 'QR Code Valid',
          description: 'Document verified successfully.',
          variant: 'success',
        })
      } else {
        toast({
          title: 'QR Code Invalid',
          description: 'This QR code is invalid or expired.',
          variant: 'destructive',
        })
      }
    },
    onError: (error: any) => {
      toast({
        title: 'Scan Failed',
        description: error.message || 'Failed to scan QR code. Please try again.',
        variant: 'destructive',
      })
    },
  })
}

