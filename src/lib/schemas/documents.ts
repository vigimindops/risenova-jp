import { z } from 'zod'

export const documentUploadSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size <= 10 * 1024 * 1024, 'File size must be less than 10MB')
    .refine(
      (file) => ['application/pdf', 'image/jpeg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.type),
      'File must be PDF, JPG, PNG, or DOC/DOCX'
    ),
  document_type: z.enum(['visa', 'passport', 'certificate', 'other']),
  description: z.string().optional(),
})

export const documentProcessingSchema = z.object({
  document_id: z.string().uuid('Invalid document ID'),
  processing_type: z.enum(['extract', 'validate', 'format', 'generate_template']),
  options: z.record(z.any()).optional(),
})

export type DocumentUploadFormData = z.infer<typeof documentUploadSchema>
export type DocumentProcessingFormData = z.infer<typeof documentProcessingSchema>

