/**
 * Global type definitions
 */

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  link: string
}

export interface Feature {
  id: string
  title: string
  description: string
  icon: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  rating: number
  image?: string
}

export interface Stat {
  id: string
  value: string
  label: string
  suffix?: string
}

