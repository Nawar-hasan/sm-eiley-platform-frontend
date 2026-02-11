'use client'

import React from "react"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Laptop, Plus, Search, MapPin, DollarSign, Calendar } from 'lucide-react'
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
import { FreelanceGig } from '@/lib/types'
import { seedFreelanceGigs } from '@/lib/seed-data'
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
import { Checkbox } from '@/components/ui/checkbox'

export default function FreelancePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [gigs, setGigs] = useState<FreelanceGig[]>([])
  const [filteredGigs, setFilteredGigs] = useState<FreelanceGig[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'تطوير ويب',
    budgetMin: '',
    budgetMax: '',
    isRemote: true,
    deadline: '',
    skills: '',
  })

  useEffect(() => {
    loadGigs()
  }, [])

  useEffect(() => {
    filterGigsList()
  }, [gigs, searchTerm, filterCategory])

  const loadGigs = async () => {
    let storedGigs = await localforage.getItem<FreelanceGig[]>('freelanceGigs')
    
    if (!storedGigs || storedGigs.length === 0) {
      storedGigs = seedFreelanceGigs
      await localforage.setItem('freelanceGigs', storedGigs)
    }
    
    setGigs(storedGigs)
  }

  const filterGigsList = () => {
    let filtered = [...gigs]

    if (searchTerm) {
      filtered = filtered.filter(g =>
        g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(g => g.category === filterCategory)
    }

    setFilteredGigs(filtered)
  }

  const handlePostGig = () => {
    if (!user || user.role === 'guest') {
      toast.error('يجب تسجيل الدخول أولاً')
      router.push('/auth/login')
      return
    }
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) {
      toast.error('يجب تسجيل الدخول أولاً')
      return
    }

    const newGig: FreelanceGig = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      category: formData.category,
      budget: {
        min: parseInt(formData.budgetMin),
        max: parseInt(formData.budgetMax),
      },
      isRemote: formData.isRemote,
      deadline: formData.deadline,
      skills: formData.skills.split(',').map(s => s.trim()),
      postedBy: user.name,
      createdAt: new Date().toISOString(),
    }

    const updatedGigs = [...gigs, newGig]
    await localforage.setItem('freelanceGigs', updatedGigs)
    setGigs(updatedGigs)

    toast.success('تم نشر المشروع بنجاح!')
    setShowForm(false)
    setFormData({
      title: '',
      description: '',
      category: 'تطوير ويب',
      budgetMin: '',
      budgetMax: '',
      isRemote: true,
      deadline: '',
      skills: '',
    })
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-background">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Laptop className="h-16 w-16 mx-auto mb-4 text-purple-500" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4">سوق العمل الحر</h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              اعثر على مشاريع مميزة أو انشر مشروعك الخاص
            </p>
            <Button size="lg" onClick={handlePostGig}>
              <Plus className="ml-2 h-5 w-5" />
              نشر مشروع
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
                  placeholder="ابحث عن مشاريع..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="الفئة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الفئات</SelectItem>
                <SelectItem value="تطوير ويب">تطوير ويب</SelectItem>
                <SelectItem value="تصميم">تصميم</SelectItem>
                <SelectItem value="كتابة المحتوى">كتابة المحتوى</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Gigs List */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {filteredGigs.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">لا توجد مشاريع مطابقة</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredGigs.map((gig, index) => (
                <motion.div
                  key={gig.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge>{gig.category}</Badge>
                        {gig.isRemote && <Badge variant="secondary">عن بُعد</Badge>}
                      </div>
                      <CardTitle className="text-xl">{gig.title}</CardTitle>
                      <CardDescription>نشر بواسطة {gig.postedBy}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {gig.description}
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center text-sm">
                          <DollarSign className="h-4 w-4 ml-2 text-green-500" />
                          <span className="font-semibold">
                            {gig.budget.min} - {gig.budget.max} ريال
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4 ml-2" />
                          موعد التسليم: {new Date(gig.deadline).toLocaleDateString('ar-SA')}
                        </div>
                        <div className="flex flex-wrap gap-2 mt-4">
                          {gig.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button className="w-full mt-4">تقديم عرض</Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Post Gig Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>نشر مشروع جديد</DialogTitle>
            <DialogDescription>
              أضف تفاصيل المشروع للعثور على أفضل المستقلين
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">عنوان المشروع *</Label>
              <Input
                id="title"
                placeholder="مثال: تطوير موقع تجارة إلكترونية"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">وصف المشروع *</Label>
              <Textarea
                id="description"
                placeholder="اشرح تفاصيل المشروع والمتطلبات..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={5}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">الفئة *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="تطوير ويب">تطوير ويب</SelectItem>
                    <SelectItem value="تصميم">تصميم</SelectItem>
                    <SelectItem value="كتابة المحتوى">كتابة المحتوى</SelectItem>
                    <SelectItem value="تسويق">تسويق</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="deadline">موعد التسليم *</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budgetMin">الميزانية الأدنى (ريال) *</Label>
                <Input
                  id="budgetMin"
                  type="number"
                  min="0"
                  value={formData.budgetMin}
                  onChange={(e) => setFormData({ ...formData, budgetMin: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetMax">الميزانية الأعلى (ريال) *</Label>
                <Input
                  id="budgetMax"
                  type="number"
                  min="0"
                  value={formData.budgetMax}
                  onChange={(e) => setFormData({ ...formData, budgetMax: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">المهارات المطلوبة (افصل بفواصل) *</Label>
              <Input
                id="skills"
                placeholder="React, Node.js, TypeScript"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                required
              />
            </div>

            <div className="flex items-center space-x-2 space-x-reverse">
              <Checkbox
                id="remote"
                checked={formData.isRemote}
                onCheckedChange={(checked) => setFormData({ ...formData, isRemote: checked as boolean })}
              />
              <Label htmlFor="remote" className="cursor-pointer">
                العمل عن بُعد
              </Label>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                نشر المشروع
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
