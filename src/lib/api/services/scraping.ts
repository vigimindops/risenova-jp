import apiClient from '../client'

export interface ScrapingJob {
  id: string
  type: 'visa_portal' | 'embassy' | 'general'
  status: 'pending' | 'running' | 'completed' | 'failed'
  started_at: string
  completed_at?: string
  results?: any
  error?: string
}

export interface ScrapingStatusResponse {
  job_id: string
  status: string
  progress?: number
  results_available: boolean
}

export const scrapingService = {
  // Project 2: Data Scraping APIs
  async executeScraping(
    type: 'visa_portal' | 'embassy' | 'general',
    config?: Record<string, any>
  ): Promise<{ job_id: string }> {
    const response = await apiClient.post('/api/v1/scraping/execute', {
      type,
      config,
    })
    return response.data
  },

  async getScrapingStatus(jobId: string): Promise<ScrapingStatusResponse> {
    const response = await apiClient.get<ScrapingStatusResponse>(
      `/api/v1/scraping/${jobId}/status`
    )
    return response.data
  },

  async getScrapingResults(jobId: string): Promise<any> {
    const response = await apiClient.get(`/api/v1/scraping/${jobId}/results`)
    return response.data
  },

  async getScrapingJobs(): Promise<ScrapingJob[]> {
    const response = await apiClient.get<ScrapingJob[]>('/api/v1/scraping/jobs')
    return response.data
  },
}

