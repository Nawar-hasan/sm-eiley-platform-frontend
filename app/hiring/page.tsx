'use client'

import React from "react"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Upload, User, MapPin, Briefcase, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useAuth } from '@/lib/auth-context'
import { toast } from 'sonner'
import localforage from 'localforage'
import { Candidate } from '@/lib/types'
import { seedCandidates } from '@/lib/seed-data'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function HiringPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterLocation, setFilterLocation] = useState('all')
  const [filterExperience, setFilterExperience] = useState('all')
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    location: '',
    skills: '',
    experience: '',
    bio: '',
    phone: '',
    cvFile: null as File | null,
  })

  useEffect(() => {
    loadCandidates()
  }, [])

  useEffect(() => {
    filterCandidatesList()
  }, [candidates, searchTerm, filterLocation, filterExperience])

  const loadCandidates = async () => {
    let storedCandidates = await localforage.getItem<Candidate[]>('candidates')
    
    if (!storedCandidates || storedCandidates.length === 0) {
      storedCandidates = seedCandidates
      await localforage.setItem('candidates', storedCandidates)
    }
    
    setCandidates(storedCandidates)
  }

  const filterCandidatesList = () => {
    let filtered = [...candidates]

    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (filterLocation !== 'all') {
      filtered = filtered.filter(c => c.location.includes(filterLocation))
    }

    if (filterExperience !== 'all') {
      const exp = parseInt(filterExperience)
      filtered = filtered.filter(c => {
        if (exp === 1) return c.experience <= 2
        if (exp === 3) return c.experience >= 3 && c.experience <= 5
        if (exp === 6) return c.experience >= 6
        return true
      })
    }

    setFilteredCandidates(filtered)
  }

  const handleCreateProfile = () => {
    if (!user || user.role === 'guest') {
      toast.error('يجب تسجيل الدخول أولاً')
      router.push('/auth/login')
      return
    }
    setShowForm(true)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (file.size > 10 * 1024 * 1024) {
        toast.error('حجم الملف يجب أن يكون أقل من 10 ميجابايت')
        return
      }
      setFormData({ ...formData, cvFile: file })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) {
      toast.error('يجب تسجيل الدخول أولاً')
      return
    }

    const newCandidate: Candidate = {
      id: Date.now().toString(),
      name: formData.name,
      title: formData.title,
      location: formData.location,
      skills: formData.skills.split(',').map(s => s.trim()),
      experience: parseInt(formData.experience),
      bio: formData.bio,
      phone: formData.phone,
      cvFile: formData.cvFile?.name || '',
      createdAt: new Date().toISOString(),
      userId: user.id,
    }

    const updatedCandidates = [...candidates, newCandidate]
    await localforage.setItem('candidates', updatedCandidates)
    setCandidates(updatedCandidates)

    toast.success('تم إنشاء الملف الشخصي بنجاح!')
    setShowForm(false)
    setFormData({
      name: '',
      title: '',
      location: '',
      skills: '',
      experience: '',
      bio: '',
      phone: '',
      cvFile: null,
    })
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Briefcase className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4">بوابة التوظيف</h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              اعرض مهاراتك للشركات أو ابحث عن المواهب المناسبة
            </p>
            <Button size="lg" onClick={handleCreateProfile}>
              <User className="ml-2 h-5 w-5" />
              إنشاء ملف شخصي
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 px-4 border-b bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="ابحث عن مرشحين..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>
            <Select value={filterLocation} onValueChange={setFilterLocation}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="الموقع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع المواقع</SelectItem>
                <SelectItem value="السعودية">السعودية</SelectItem>
                <SelectItem value="الإمارات">الإمارات</SelectItem>
                <SelectItem value="مصر">مصر</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterExperience} onValueChange={setFilterExperience}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="الخبرة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع المستويات</SelectItem>
                <SelectItem value="1">0-2 سنوات</SelectItem>
                <SelectItem value="3">3-5 سنوات</SelectItem>
                <SelectItem value="6">6+ سنوات</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Candidates Directory */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {filteredCandidates.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">لا توجد نتائج مطابقة</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCandidates.map((candidate, index) => (
                <motion.div
                  key={candidate.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl mb-1">{candidate.name}</CardTitle>
                          <CardDescription>{candidate.title}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 ml-2" />
                          {candidate.location}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Briefcase className="h-4 w-4 ml-2" />
                          {candidate.experience} سنوات خبرة
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {candidate.bio}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {candidate.skills.slice(0, 3).map((skill) => (
                            <Badge key={skill} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                          {candidate.skills.length > 3 && (
                            <Badge variant="outline">+{candidate.skills.length - 3}</Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Create Profile Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>إنشاء ملف مرشح</DialogTitle>
            <DialogDescription>
              أضف معلوماتك المهنية ليتمكن أصحاب العمل من الوصول إليك
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">الاسم الكامل *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">المسمى الوظيفي *</Label>
                <Input
                  id="title"
                  placeholder="مطور ويب Full Stack"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">الموقع *</Label>
                <Input
                  id="location"
                  placeholder="الرياض، السعودية"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">سنوات الخبرة *</Label>
                <Input
                  id="experience"
                  type="number"
                  min="0"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">المهارات (افصل بفواصل) *</Label>
              <Input
                id="skills"
                placeholder="React, Node.js, TypeScript"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">رقم الهاتف *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+966501234567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">نبذة مختصرة *</Label>
              <Textarea
                id="bio"
                placeholder="اكتب نبذة عن خبراتك ومهاراتك..."
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cv">السيرة الذاتية (PDF/DOCX - حد أقصى 10MB)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="cv"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="cursor-pointer"
                />
                {formData.cvFile && (
                  <Badge variant="secondary">{formData.cvFile.name}</Badge>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                <Upload className="ml-2 h-4 w-4" />
                إنشاء الملف
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                إلغاء
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
