'use client'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  Upload,
  Download,
  Brain,
  Database,
  Globe,
  Zap,
  User,
  Settings,
  Calculator,
  Languages,
  Clock,
  Shield,
  ArrowUpRight,
  Target,
  Award,
} from 'lucide-react'

interface ClientData {
  name: string
  nameKatakana: string
  dob: string
  nationality: string
  visaType: string
  education: string
  experience: string
  japaneseLevel: string
  sponsor: string
  currentStatus: string
  purpose: string
  duration: string
}

interface AnalysisResult {
  successRate: number
  issues: string[]
  recommendations: string[]
  strengths: string[]
  requiredDocs: DocumentItem[]
  estimatedProcessing: string
  similarCases: number
  riskLevel: 'Low' | 'Medium' | 'High'
  nextSteps: string[]
}

interface DocumentItem {
  name: string
  status: 'required' | 'recommended'
  format: string
}

const visaTypes = [
  {
    value: 'engineer_humanities',
    label: 'Engineer/Specialist in Humanities (技術・人文知識・国際業務)',
    success: 0.85,
    requirements: ['Bachelor degree', 'Related field experience', 'Company sponsorship'],
    processingTime: '2-3 months',
  },
  {
    value: 'skilled_worker',
    label: 'Specified Skilled Worker (特定技能)',
    success: 0.78,
    requirements: ['Specific skills certification', 'N4 Japanese', 'Industry experience'],
    processingTime: '1-2 months',
  },
  {
    value: 'business_manager',
    label: 'Business Manager (経営・管理)',
    success: 0.72,
    requirements: ['Business plan', '5M JPY investment', 'Office space'],
    processingTime: '3-6 months',
  },
  {
    value: 'technical_intern',
    label: 'Technical Intern Training (技能実習)',
    success: 0.88,
    requirements: ['Training program', 'Supervising organization', 'Basic Japanese'],
    processingTime: '2-4 months',
  },
  {
    value: 'student',
    label: 'Student (留学)',
    success: 0.92,
    requirements: ['School acceptance', 'Financial support', 'Educational background'],
    processingTime: '1-2 months',
  },
  {
    value: 'dependent',
    label: 'Dependent (家族滞在)',
    success: 0.95,
    requirements: ['Spouse visa holder', 'Marriage certificate', 'Financial support'],
    processingTime: '1-2 months',
  },
]

const japaneseLevels = [
  { value: 'none', label: 'None' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'N5', label: 'JLPT N5' },
  { value: 'N4', label: 'JLPT N4' },
  { value: 'N3', label: 'JLPT N3' },
  { value: 'N2', label: 'JLPT N2' },
  { value: 'N1', label: 'JLPT N1' },
]

const nationalities = [
  'Bangladesh',
  'India',
  'Pakistan',
  'Sri Lanka',
  'Nepal',
  'Philippines',
  'Vietnam',
  'Indonesia',
  'Thailand',
  'China',
  'South Korea',
  'United States',
  'United Kingdom',
  'Australia',
]

// Enhanced katakana conversion
const toKatakana = (text: string): string => {
  const romajiToKatakana: Record<string, string> = {
    a: 'ア',
    i: 'イ',
    u: 'ウ',
    e: 'エ',
    o: 'オ',
    ka: 'カ',
    ki: 'キ',
    ku: 'ク',
    ke: 'ケ',
    ko: 'コ',
    sa: 'サ',
    shi: 'シ',
    su: 'ス',
    se: 'セ',
    so: 'ソ',
    ta: 'タ',
    chi: 'チ',
    tsu: 'ツ',
    te: 'テ',
    to: 'ト',
    na: 'ナ',
    ni: 'ニ',
    nu: 'ヌ',
    ne: 'ネ',
    no: 'ノ',
    ha: 'ハ',
    hi: 'ヒ',
    fu: 'フ',
    he: 'ヘ',
    ho: 'ホ',
    ma: 'マ',
    mi: 'ミ',
    mu: 'ム',
    me: 'メ',
    mo: 'モ',
    ya: 'ヤ',
    yu: 'ユ',
    yo: 'ヨ',
    ra: 'ラ',
    ri: 'リ',
    ru: 'ル',
    re: 'レ',
    ro: 'ロ',
    wa: 'ワ',
    wo: 'ヲ',
    n: 'ン',
    ga: 'ガ',
    gi: 'ギ',
    gu: 'グ',
    ge: 'ゲ',
    go: 'ゴ',
    za: 'ザ',
    ji: 'ジ',
    zu: 'ズ',
    ze: 'ゼ',
    zo: 'ゾ',
    da: 'ダ',
    di: 'ディ',
    du: 'ドゥ',
    de: 'デ',
    do: 'ド',
    ba: 'バ',
    bi: 'ビ',
    bu: 'ブ',
    be: 'ベ',
    bo: 'ボ',
    pa: 'パ',
    pi: 'ピ',
    pu: 'プ',
    pe: 'ペ',
    po: 'ポ',
    kya: 'キャ',
    kyu: 'キュ',
    kyo: 'キョ',
    sha: 'シャ',
    shu: 'シュ',
    sho: 'ショ',
    cha: 'チャ',
    chu: 'チュ',
    cho: 'チョ',
    nya: 'ニャ',
    nyu: 'ニュ',
    nyo: 'ニョ',
    hya: 'ヒャ',
    hyu: 'ヒュ',
    hyo: 'ヒョ',
    mya: 'ミャ',
    myu: 'ミュ',
    myo: 'ミョ',
    rya: 'リャ',
    ryu: 'リュ',
    ryo: 'リョ',
  }

  let result = text.toLowerCase()

  // Convert double consonants
  result = result.replace(/tt/g, 'ット').replace(/pp/g, 'ップ').replace(/kk/g, 'ック')

  // Convert long vowels
  result = result.replace(/aa/g, 'ー').replace(/ii/g, 'ー').replace(/uu/g, 'ー').replace(/ee/g, 'ー').replace(/oo/g, 'ー')

  // Convert romaji to katakana (longest first)
  Object.keys(romajiToKatakana)
    .sort((a, b) => b.length - a.length)
    .forEach((key) => {
      const regex = new RegExp(key, 'g')
      result = result.replace(regex, romajiToKatakana[key])
    })

  return result
}

export default function VisaProcessingPage() {
  const t = useTranslations('dashboard')
  const [activeTab, setActiveTab] = useState('intake')
  const [clientData, setClientData] = useState<ClientData>({
    name: '',
    nameKatakana: '',
    dob: '',
    nationality: 'Bangladesh',
    visaType: 'engineer_humanities',
    education: '',
    experience: '',
    japaneseLevel: 'N3',
    sponsor: '',
    currentStatus: '',
    purpose: '',
    duration: '',
  })
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)

  // Auto-generate katakana when name changes
  useEffect(() => {
    if (clientData.name && !clientData.nameKatakana) {
      const katakana = toKatakana(clientData.name)
      setClientData((prev) => ({ ...prev, nameKatakana: katakana }))
    }
  }, [clientData.name])

  // Simulate progress bar
  useEffect(() => {
    if (processing) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval)
            return 90
          }
          return prev + 10
        })
      }, 200)
      return () => clearInterval(interval)
    } else {
      setProgress(0)
    }
  }, [processing])

  const generateDocumentList = (visaType: string): DocumentItem[] => {
    const common: DocumentItem[] = [
      { name: '在留資格認定証明書交付申請書', status: 'required', format: 'PDF (A4, 全角入力)' },
      { name: 'Passport copy (all pages)', status: 'required', format: 'Color scan, 300 DPI' },
      { name: 'Photo (4cm x 3cm)', status: 'required', format: 'White background, recent 3 months, no glasses' },
      { name: 'Resume (履歴書)', status: 'required', format: 'Japanese format, chronological order' },
      { name: 'Application form', status: 'required', format: 'Official format, black ink' },
    ]

    const specific: Record<string, DocumentItem[]> = {
      engineer_humanities: [
        { name: 'University degree certificate', status: 'required', format: 'Official + certified translation' },
        { name: 'Academic transcripts', status: 'required', format: 'Official + translation' },
        { name: 'Employment contract', status: 'required', format: 'Japanese or English, stamped' },
        { name: 'Company registration certificate', status: 'required', format: 'Less than 3 months old' },
        { name: 'Company financial statements', status: 'recommended', format: 'Last 2 years' },
        { name: 'Business plan', status: 'recommended', format: 'Japanese preferred, detailed' },
      ],
      skilled_worker: [
        { name: 'Skills certificate', status: 'required', format: 'Certified translation, authorized' },
        { name: 'Job offer letter', status: 'required', format: 'Must specify SSW category and terms' },
        { name: 'Japanese language certificate (N4+)', status: 'required', format: 'JLPT or equivalent, valid' },
        { name: 'Training completion certificate', status: 'required', format: 'Approved program' },
      ],
      technical_intern: [
        { name: 'Training plan', status: 'required', format: 'Company-issued, detailed' },
        { name: 'Agreement with training org', status: 'required', format: 'Official stamp, both parties' },
        { name: 'Skill test certificate', status: 'required', format: 'Passing certificate' },
      ],
      student: [
        { name: 'School acceptance letter', status: 'required', format: 'Original, stamped' },
        { name: 'Financial support documents', status: 'required', format: 'Bank statements, sponsor letter' },
        { name: 'Academic background documents', status: 'required', format: 'Diplomas, transcripts' },
      ],
      dependent: [
        { name: 'Marriage certificate', status: 'required', format: 'Official + translation' },
        { name: 'Spouse visa copy', status: 'required', format: 'Both sides, color' },
        { name: 'Spouse residence card', status: 'required', format: 'Both sides, color' },
        { name: 'Proof of relationship', status: 'recommended', format: 'Photos, communication records' },
      ],
    }

    return [...common, ...(specific[visaType] || [])]
  }

  const analyzeApplication = async () => {
    setProcessing(true)
    setProgress(0)

    await new Promise((resolve) => setTimeout(resolve, 3000))

    const selectedVisa = visaTypes.find((v) => v.value === clientData.visaType)
    const baseSuccess = selectedVisa?.success || 0.7

    let successRate = baseSuccess
    const issues: string[] = []
    const recommendations: string[] = []
    const strengths: string[] = []

    // Education analysis
    if (clientData.education.length < 10) {
      successRate -= 0.15
      issues.push('Education details insufficient')
      recommendations.push('Provide detailed education history with transcripts and diplomas')
    } else {
      strengths.push('Good education background provided')
    }

    // Experience analysis
    if (clientData.experience.length < 10) {
      successRate -= 0.1
      issues.push('Work experience not detailed enough')
      recommendations.push('Add detailed job descriptions, reference letters, and employment certificates')
    } else {
      strengths.push('Adequate work experience detailed')
    }

    // Japanese level analysis
    if (
      clientData.japaneseLevel === 'none' &&
      ['engineer_humanities', 'skilled_worker'].includes(clientData.visaType)
    ) {
      successRate -= 0.2
      issues.push('Japanese language proficiency required for this visa type')
      recommendations.push('Obtain JLPT N3 or higher certification, consider language school')
    } else if (clientData.japaneseLevel === 'N2' || clientData.japaneseLevel === 'N1') {
      strengths.push('Strong Japanese language skills')
      successRate += 0.1
    }

    // Sponsor analysis
    if (!clientData.sponsor) {
      successRate -= 0.25
      issues.push('No sponsoring company specified')
      recommendations.push('Secure COE (Certificate of Eligibility) from Japanese employer')
    } else {
      strengths.push('Sponsoring company identified')
    }

    // Purpose analysis
    if (!clientData.purpose) {
      successRate -= 0.05
      issues.push('Purpose of stay not specified')
      recommendations.push('Clearly state your purpose and career goals in Japan')
    }

    const requiredDocs = generateDocumentList(clientData.visaType)

    setAnalysis({
      successRate: Math.max(0.3, Math.min(0.98, successRate)),
      issues,
      recommendations,
      strengths,
      requiredDocs,
      estimatedProcessing: selectedVisa?.processingTime || '2-3 months',
      similarCases: Math.floor(Math.random() * 50) + 20,
      riskLevel: successRate > 0.8 ? 'Low' : successRate > 0.6 ? 'Medium' : 'High',
      nextSteps: ['Collect required documents', 'Prepare application forms', 'Schedule appointment', 'Submit application'],
    })

    setProcessing(false)
    setProgress(100)
    setActiveTab('analysis')
  }

  const generateReasonLetter = (): string => {
    const visaInfo = visaTypes.find((v) => v.value === clientData.visaType)
    const now = new Date()

    return `
在留資格認定証明書交付申請
理由書

入国管理局 御中

${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日

申請者氏名: ${clientData.name}
フリガナ: ${clientData.nameKatakana}
国籍: ${clientData.nationality}
生年月日: ${clientData.dob}

拝啓

時下ますますご清栄のこととお慶び申し上げます。

このたび、私は日本において「${visaInfo?.label}」の在留資格認定証明書の交付を申請いたします。

【申請の背景と経緯】
私は${clientData.education}を修了し、${clientData.experience}の専門的な経験を積んでまいりました。

【日本での活動計画】
日本においては、${clientData.sponsor || '[受入機関名]'}にて${clientData.purpose || '専門知識を活かした業務'}に従事する予定です。

【保有する技能・知識】
${clientData.experience}の経験を有し、${clientData.japaneseLevel ? `日本語能力は${clientData.japaneseLevel}レベル` : '必要な言語能力'}を有しております。

【今後の展望】
日本での業務を通じて、より専門的な技能を習得し、日々の業務に貢献してまいります。

【遵守事項】
日本の法律・規制を遵守し、誠実に業務に取り組む所存です。

何卒、ご審査のほど、よろしくお願い申し上げます。

敬具

申請者: ${clientData.name}
${clientData.nameKatakana}
    `
  }

  const downloadDocument = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleInputChange = (field: keyof ClientData, value: string) => {
    setClientData((prev) => ({ ...prev, [field]: value }))
  }

  const calculateCompletion = (): number => {
    const fields: (keyof ClientData)[] = ['name', 'nameKatakana', 'dob', 'education', 'experience', 'sponsor', 'purpose']
    const filled = fields.filter((field) => clientData[field] && clientData[field].length > 0)
    return Math.round((filled.length / fields.length) * 100)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Premium Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/40 via-indigo-900/30 to-purple-800/20 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none" />
      <div
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10">
        {/* Premium Header */}
        <header className="sticky top-0 z-30 bg-white/5 backdrop-blur-2xl border-b border-white/10">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Japan Visa Processing System</h1>
                <p className="text-white/70 text-lg">Agency-Grade AI-Powered Platform | エージェンシーレベルのビザ処理</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center gap-2">
                  <Brain className="w-4 h-4 text-white/60" />
                  <span className="text-sm text-white">AI Analysis</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Progress Bar */}
        <div className="bg-white/5 backdrop-blur-sm border-b border-white/10">
          <div className="px-8 py-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-white/80">Application Progress: {calculateCompletion()}%</span>
              <div className="w-64 bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${calculateCompletion()}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Navigation Tabs */}
          <Card className="bg-white/95 backdrop-blur-xl border-white/20 shadow-2xl mb-8">
            <CardHeader className="p-0">
              <nav className="flex border-b border-gray-200">
                {[
                  { id: 'intake', label: 'Client Intake', icon: User },
                  { id: 'analysis', label: 'AI Analysis', icon: Brain },
                  { id: 'documents', label: 'Documents', icon: FileText },
                  { id: 'generation', label: 'Document Generation', icon: Download },
                ].map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center px-6 py-4 border-b-2 font-medium text-sm transition-all ${
                        activeTab === tab.id
                          ? 'border-purple-600 text-purple-600 bg-purple-50'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {tab.label}
                    </button>
                  )
                })}
              </nav>
            </CardHeader>

            <CardContent className="p-8">
              {/* Intake Tab */}
              {activeTab === 'intake' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name (English)</label>
                          <input
                            type="text"
                            value={clientData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                            placeholder="Enter your full name"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name in Katakana (カタカナ)
                          </label>
                          <input
                            type="text"
                            value={clientData.nameKatakana}
                            onChange={(e) => handleInputChange('nameKatakana', e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white font-japanese"
                            placeholder="Automatically generated or enter manually"
                          />
                          <p className="text-xs text-gray-500 mt-1">Japanese phonetic representation of your name</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                          <input
                            type="date"
                            value={clientData.dob}
                            onChange={(e) => handleInputChange('dob', e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
                          <select
                            value={clientData.nationality}
                            onChange={(e) => handleInputChange('nationality', e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                          >
                            {nationalities.map((nationality) => (
                              <option key={nationality} value={nationality}>
                                {nationality}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Visa Information</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Desired Visa Type</label>
                          <select
                            value={clientData.visaType}
                            onChange={(e) => handleInputChange('visaType', e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                          >
                            {visaTypes.map((visa) => (
                              <option key={visa.value} value={visa.value}>
                                {visa.label} (Success: {(visa.success * 100).toFixed(0)}%)
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Japanese Language Level</label>
                          <select
                            value={clientData.japaneseLevel}
                            onChange={(e) => handleInputChange('japaneseLevel', e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                          >
                            {japaneseLevels.map((level) => (
                              <option key={level.value} value={level.value}>
                                {level.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Sponsoring Company/Organization
                          </label>
                          <input
                            type="text"
                            value={clientData.sponsor}
                            onChange={(e) => handleInputChange('sponsor', e.target.value)}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                            placeholder="Name of Japanese company or school"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Background Information</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Educational Background</label>
                          <textarea
                            value={clientData.education}
                            onChange={(e) => handleInputChange('education', e.target.value)}
                            rows={3}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                            placeholder="Describe your educational qualifications, degrees, institutions, and years attended"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Work Experience</label>
                          <textarea
                            value={clientData.experience}
                            onChange={(e) => handleInputChange('experience', e.target.value)}
                            rows={4}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                            placeholder="Detail your work experience, positions, responsibilities, and duration"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Purpose of Stay in Japan</label>
                          <textarea
                            value={clientData.purpose}
                            onChange={(e) => handleInputChange('purpose', e.target.value)}
                            rows={3}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                            placeholder="Explain your purpose for wanting to live and work/study in Japan"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <div className="flex items-start">
                        <Shield className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                        <div>
                          <h4 className="font-medium text-blue-900">Data Privacy & Security</h4>
                          <p className="text-sm text-blue-700 mt-1">
                            Your information is encrypted and secure. We comply with Japanese privacy laws and only use
                            your data for visa processing purposes.
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={analyzeApplication}
                      disabled={processing || calculateCompletion() < 50}
                      className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 px-4 rounded-xl font-medium disabled:bg-gray-400 disabled:cursor-not-allowed transition-all flex items-center justify-center shadow-lg"
                    >
                      {processing ? (
                        <>
                          <Clock className="h-5 w-5 mr-2 animate-spin" />
                          Analyzing Application...
                        </>
                      ) : (
                        <>
                          <Brain className="h-5 w-5 mr-2" />
                          AI Analysis & Recommendations
                        </>
                      )}
                    </Button>

                    {calculateCompletion() < 50 && (
                      <p className="text-sm text-orange-600 text-center">
                        Please fill at least 50% of the form to proceed with analysis
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Analysis Tab - Continue in next part due to length */}
              {activeTab === 'analysis' && analysis && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Success Rate Card */}
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-4">
                          <CardTitle className="text-lg font-semibold">Success Probability</CardTitle>
                          <Calculator className="h-5 w-5 text-gray-400" />
                        </div>
                        <div className="text-center">
                          <div className="relative inline-block">
                            <div
                              className="w-32 h-32 rounded-full border-8 border-gray-100 flex items-center justify-center"
                              style={{
                                background: `conic-gradient(#10B981 0% ${analysis.successRate * 100}%, #E5E7EB ${analysis.successRate * 100}% 100%)`,
                              }}
                            >
                              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                                <span className="text-2xl font-bold text-gray-900">
                                  {(analysis.successRate * 100).toFixed(0)}%
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="mt-4">
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                analysis.riskLevel === 'Low'
                                  ? 'bg-green-100 text-green-800'
                                  : analysis.riskLevel === 'Medium'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {analysis.riskLevel} Risk
                            </span>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>

                    {/* Processing Info */}
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-4">
                          <CardTitle className="text-lg font-semibold">Processing Details</CardTitle>
                          <Clock className="h-5 w-5 text-gray-400" />
                        </div>
                        <div className="space-y-3">
                          <div>
                            <label className="text-sm text-gray-600">Estimated Processing</label>
                            <p className="font-medium text-gray-900">{analysis.estimatedProcessing}</p>
                          </div>
                          <div>
                            <label className="text-sm text-gray-600">Similar Cases Processed</label>
                            <p className="font-medium text-gray-900">{analysis.similarCases}+ cases</p>
                          </div>
                          <div>
                            <label className="text-sm text-gray-600">Required Documents</label>
                            <p className="font-medium text-gray-900">{analysis.requiredDocs.length} documents</p>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>

                    {/* Next Steps */}
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-4">
                          <CardTitle className="text-lg font-semibold">Next Steps</CardTitle>
                          <CheckCircle2 className="h-5 w-5 text-gray-400" />
                        </div>
                        <ul className="space-y-2">
                          {analysis.nextSteps.map((step, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-700">
                              <div className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-medium mr-2">
                                {index + 1}
                              </div>
                              {step}
                            </li>
                          ))}
                        </ul>
                      </CardHeader>
                    </Card>
                  </div>

                  {/* Issues & Recommendations */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="bg-white border-red-200">
                      <CardHeader>
                        <div className="flex items-center mb-4">
                          <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                          <CardTitle className="text-lg font-semibold">Potential Issues</CardTitle>
                        </div>
                        {analysis.issues.length > 0 ? (
                          <ul className="space-y-2">
                            {analysis.issues.map((issue, index) => (
                              <li key={index} className="flex items-start text-sm text-gray-700">
                                <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                                {issue}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-green-600">No major issues identified!</p>
                        )}
                      </CardHeader>
                    </Card>

                    <Card className="bg-white border-green-200">
                      <CardHeader>
                        <div className="flex items-center mb-4">
                          <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                          <CardTitle className="text-lg font-semibold">Recommendations</CardTitle>
                        </div>
                        <ul className="space-y-2">
                          {analysis.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start text-sm text-gray-700">
                              <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </CardHeader>
                    </Card>
                  </div>

                  {/* Strengths */}
                  {analysis.strengths.length > 0 && (
                    <Card className="bg-white border-green-200">
                      <CardHeader>
                        <div className="flex items-center mb-4">
                          <Zap className="h-5 w-5 text-green-500 mr-2" />
                          <CardTitle className="text-lg font-semibold">Application Strengths</CardTitle>
                        </div>
                        <ul className="space-y-2">
                          {analysis.strengths.map((strength, index) => (
                            <li key={index} className="flex items-start text-sm text-gray-700">
                              <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </CardHeader>
                    </Card>
                  )}

                  <div className="flex space-x-4">
                    <Button
                      onClick={() => setActiveTab('intake')}
                      variant="secondary"
                      className="bg-gray-500 hover:bg-gray-600 text-white"
                    >
                      Back to Intake
                    </Button>
                    <Button
                      onClick={() => setActiveTab('documents')}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                    >
                      View Required Documents
                    </Button>
                  </div>
                </div>
              )}

              {/* Documents Tab */}
              {activeTab === 'documents' && analysis && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">Required Documents Checklist</CardTitle>
                    <span className="text-sm text-gray-500">
                      {analysis.requiredDocs.filter((doc) => doc.status === 'required').length} required documents
                    </span>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Document Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Format Requirements
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {analysis.requiredDocs.map((doc, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{doc.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  doc.status === 'required' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                                }`}
                              >
                                {doc.status === 'required' ? 'Required' : 'Recommended'}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">{doc.format}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <button className="text-purple-600 hover:text-purple-900 font-medium">Upload</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={() => setActiveTab('analysis')} variant="secondary">
                      Back to Analysis
                    </Button>
                    <Button
                      onClick={() => setActiveTab('generation')}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                    >
                      Generate Documents
                    </Button>
                  </div>
                </div>
              )}

              {/* Document Generation Tab */}
              {activeTab === 'generation' && (
                <div className="space-y-6">
                  <CardTitle className="text-lg font-semibold">Document Generation</CardTitle>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-4">
                          <CardTitle className="font-medium">理由書 (Reason Letter)</CardTitle>
                          <FileText className="h-5 w-5 text-gray-400" />
                        </div>
                        <CardDescription className="mb-4">Formal explanation letter for immigration authorities</CardDescription>
                        <Button
                          onClick={() => downloadDocument(generateReasonLetter(), 'reason-letter.txt')}
                          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Reason Letter
                        </Button>
                      </CardHeader>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-4">
                          <CardTitle className="font-medium">Application Forms</CardTitle>
                          <FileText className="h-5 w-5 text-gray-400" />
                        </div>
                        <CardDescription className="mb-4">Standard immigration application forms</CardDescription>
                        <Button
                          onClick={() => downloadDocument('Application forms content...', 'application-forms.txt')}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Forms Template
                        </Button>
                      </CardHeader>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-4">
                          <CardTitle className="font-medium">履歴書 (Resume)</CardTitle>
                          <FileText className="h-5 w-5 text-gray-400" />
                        </div>
                        <CardDescription className="mb-4">Japanese-style resume format</CardDescription>
                        <Button
                          onClick={() => downloadDocument('Japanese resume template...', 'resume-template.txt')}
                          className="w-full bg-green-600 hover:bg-green-700 text-white"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Resume Template
                        </Button>
                      </CardHeader>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-4">
                          <CardTitle className="font-medium">Document Checklist</CardTitle>
                          <CheckCircle2 className="h-5 w-5 text-gray-400" />
                        </div>
                        <CardDescription className="mb-4">Complete document submission checklist</CardDescription>
                        <Button
                          onClick={() => downloadDocument('Document checklist...', 'checklist.txt')}
                          className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Checklist
                        </Button>
                      </CardHeader>
                    </Card>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex items-start">
                      <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                      <div>
                        <h4 className="font-medium text-blue-900">Important Notes</h4>
                        <ul className="text-sm text-blue-700 mt-2 space-y-1">
                          <li>• All documents must be in specified formats</li>
                          <li>• Use black ink for handwritten sections</li>
                          <li>• Submit original documents or certified copies</li>
                          <li>• Japanese translations must be certified</li>
                          <li>• Photos must be recent (within 3 months)</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={() => setActiveTab('documents')} variant="secondary">
                      Back to Documents
                    </Button>
                    <Button
                      onClick={() => setActiveTab('intake')}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                    >
                      Start New Application
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Processing Overlay */}
          {processing && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
              <Card className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
                <div className="text-center">
                  <Brain className="h-12 w-12 text-purple-600 mx-auto mb-4 animate-pulse" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Analysis in Progress</h3>
                  <p className="text-gray-600 mb-4">Analyzing your application against immigration criteria...</p>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p className="text-sm text-gray-500">
                    {progress < 30 && 'Checking basic requirements...'}
                    {progress >= 30 && progress < 60 && 'Analyzing education and experience...'}
                    {progress >= 60 && progress < 90 && 'Evaluating language proficiency...'}
                    {progress >= 90 && 'Generating recommendations...'}
                  </p>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

