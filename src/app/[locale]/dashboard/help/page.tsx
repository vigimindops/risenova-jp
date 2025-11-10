'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  HelpCircle,
  Book,
  MessageCircle,
  Mail,
  Phone,
  Search,
  ChevronRight,
  FileText,
  Video,
  HeadphonesIcon,
} from 'lucide-react'

const faqs = [
  { id: '1', question: 'How do I upload documents?', answer: 'Click the "Upload Document" button in the Documents section and select your files.' },
  { id: '2', question: 'What file formats are supported?', answer: 'We support PDF, DOCX, JPG, PNG, and other common document formats.' },
  { id: '3', question: 'How long does verification take?', answer: 'Most documents are verified within 2-4 hours using our AI-powered system.' },
  { id: '4', question: 'Can I track my application status?', answer: 'Yes, you can track all your applications in real-time from the Dashboard.' },
]

const helpResources = [
  { icon: Book, title: 'Documentation', description: 'Comprehensive guides and tutorials', href: '#' },
  { icon: Video, title: 'Video Tutorials', description: 'Step-by-step video guides', href: '#' },
  { icon: FileText, title: 'FAQ', description: 'Frequently asked questions', href: '#' },
  { icon: MessageCircle, title: 'Live Chat', description: 'Get instant help from our team', href: '#' },
]

export default function HelpPage() {
  const t = useTranslations('dashboard')

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      {/* Gripped Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute inset-0 features-grid-pattern opacity-20" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background-elevated/80 backdrop-blur-2xl border-b border-border">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Help & Support</h1>
                <p className="text-text-secondary text-lg">Get help and find answers to your questions</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Search */}
          <div className="relative gripped-feature-container p-6">
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            <div className="absolute inset-0 gripped-lines opacity-20" />
            <div className="flex items-center gap-4 relative z-10">
              <Search className="w-6 h-6 text-text-tertiary" />
              <input
                type="text"
                placeholder="Search for help..."
                className="flex-1 bg-background-surface border border-border rounded-xl px-4 py-3 text-white placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                Search
              </Button>
            </div>
          </div>

          {/* Help Resources */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpResources.map((resource, index) => {
              const Icon = resource.icon
              return (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="relative gripped-feature-container p-6 h-full cursor-pointer">
                    <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
                    <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
                    <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
                    <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
                    <div className="absolute inset-0 gripped-lines opacity-20" />
                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{resource.title}</h3>
                      <p className="text-sm text-text-secondary mb-4">{resource.description}</p>
                      <Button variant="ghost" className="text-primary hover:text-primary/80 p-0">
                        Learn More <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* FAQ Section */}
          <div className="relative gripped-feature-container p-8 overflow-hidden">
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            <div className="absolute inset-0 gripped-lines opacity-20" />
            <div className="relative z-10">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Frequently Asked Questions</h2>
                <p className="text-text-secondary">Find answers to common questions</p>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative gripped-feature-container p-6"
                  >
                    <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                    <h3 className="text-lg font-semibold text-white mb-2 relative z-10">{faq.question}</h3>
                    <p className="text-sm text-text-secondary relative z-10">{faq.answer}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="relative gripped-feature-container p-8">
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            <div className="absolute inset-0 gripped-lines opacity-20" />
            <div className="relative z-10">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Contact Support</h2>
                <p className="text-text-secondary">Get in touch with our support team</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: Mail, label: 'Email', value: 'support@risenova.jp', action: 'mailto:support@risenova.jp' },
                  { icon: Phone, label: 'Phone', value: '+81 XX XXXX XXXX', action: 'tel:+81XXXXXXXXX' },
                  { icon: HeadphonesIcon, label: 'Live Chat', value: 'Available 24/7', action: '#' },
                ].map((contact, index) => {
                  const Icon = contact.icon
                  return (
                    <motion.div
                      key={contact.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative gripped-feature-container p-6 text-center"
                    >
                      <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                      <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                      <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                      <Icon className="w-8 h-8 text-primary mx-auto mb-4 relative z-10" />
                      <h3 className="text-lg font-semibold text-white mb-2 relative z-10">{contact.label}</h3>
                      <p className="text-sm text-text-secondary mb-4 relative z-10">{contact.value}</p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-background-surface border-border text-white hover:bg-background-elevated relative z-10"
                        asChild
                      >
                        <a href={contact.action}>{contact.label === 'Live Chat' ? 'Start Chat' : 'Contact'}</a>
                      </Button>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

