'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Settings,
  User,
  Bell,
  Shield,
  Globe,
  Palette,
  Save,
} from 'lucide-react'

export default function SettingsPage() {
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
                <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
                <p className="text-text-secondary text-lg">Manage your account and preferences</p>
              </div>
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Settings Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Profile Settings */}
            <div className="relative gripped-feature-container p-6">
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
              <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
              <div className="absolute inset-0 gripped-lines opacity-20" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white">Profile Settings</h2>
                </div>
                <p className="text-text-secondary mb-4">Update your personal information</p>
                <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Enterprise User"
                    className="w-full px-4 py-3 bg-background-surface border border-border rounded-xl text-white placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="admin@risenova.jp"
                    className="w-full px-4 py-3 bg-background-surface border border-border rounded-xl text-white placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Phone</label>
                  <input
                    type="tel"
                    placeholder="+81 XX XXXX XXXX"
                    className="w-full px-4 py-3 bg-background-surface border border-border rounded-xl text-white placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="relative gripped-feature-container p-6">
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
              <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
              <div className="absolute inset-0 gripped-lines opacity-20" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <Bell className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white">Notifications</h2>
                </div>
                <p className="text-text-secondary mb-4">Manage your notification preferences</p>
                <div className="space-y-4">
                {[
                  { label: 'Email Notifications', checked: true },
                  { label: 'Push Notifications', checked: true },
                  { label: 'SMS Alerts', checked: false },
                  { label: 'Weekly Reports', checked: true },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background-surface border border-border/50">
                    <span className="text-white">{item.label}</span>
                    <input
                      type="checkbox"
                      defaultChecked={item.checked}
                      className="w-5 h-5 rounded border-border bg-background-surface text-primary focus:ring-primary"
                    />
                  </div>
                ))}
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="relative gripped-feature-container p-6">
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
              <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
              <div className="absolute inset-0 gripped-lines opacity-20" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white">Security</h2>
                </div>
                <p className="text-text-secondary mb-4">Manage your security settings</p>
                <div className="space-y-4">
                  <Button variant="outline" className="w-full bg-background-surface border-border text-white hover:bg-background-elevated">
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full bg-background-surface border-border text-white hover:bg-background-elevated">
                    Enable Two-Factor Authentication
                  </Button>
                  <Button variant="outline" className="w-full bg-background-surface border-border text-white hover:bg-background-elevated">
                    View Active Sessions
                  </Button>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="relative gripped-feature-container p-6">
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
              <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
              <div className="absolute inset-0 gripped-lines opacity-20" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <Palette className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white">Preferences</h2>
                </div>
                <p className="text-text-secondary mb-4">Customize your experience</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Language</label>
                    <select className="w-full px-4 py-3 bg-background-surface border border-border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="en">English</option>
                      <option value="ja">日本語</option>
                      <option value="bn">বাংলা</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Theme</label>
                    <select className="w-full px-4 py-3 bg-background-surface border border-border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="dark">Dark</option>
                      <option value="light">Light</option>
                      <option value="auto">Auto</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Time Zone</label>
                    <select className="w-full px-4 py-3 bg-background-surface border border-border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                      <option value="UTC">UTC</option>
                      <option value="America/New_York">America/New_York (EST)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

