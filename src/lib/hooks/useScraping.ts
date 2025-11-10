import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { scrapingService, type ScrapingJob } from '@/lib/api/services/scraping'
import { useToast } from '@/hooks/use-toast'

export function useScrapingJobs() {
  return useQuery({
    queryKey: ['scraping', 'jobs'],
    queryFn: () => scrapingService.getScrapingJobs(),
  })
}

export function useScrapingStatus(jobId: string) {
  return useQuery({
    queryKey: ['scraping', jobId, 'status'],
    queryFn: () => scrapingService.getScrapingStatus(jobId),
    enabled: !!jobId,
    refetchInterval: 5000, // Poll every 5 seconds
  })
}

export function useExecuteScraping() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: ({
      type,
      config,
    }: {
      type: 'visa_portal' | 'embassy' | 'general'
      config?: Record<string, any>
    }) => scrapingService.executeScraping(type, config),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['scraping', 'jobs'] })
      toast({
        title: 'Scraping Started',
        description: `Job ${data.job_id} has been queued for processing.`,
        variant: 'success',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Scraping Failed',
        description: error.message || 'Failed to start scraping job. Please try again.',
        variant: 'destructive',
      })
    },
  })
}

export function useScrapingResults(jobId: string) {
  return useQuery({
    queryKey: ['scraping', jobId, 'results'],
    queryFn: () => scrapingService.getScrapingResults(jobId),
    enabled: !!jobId,
  })
}

