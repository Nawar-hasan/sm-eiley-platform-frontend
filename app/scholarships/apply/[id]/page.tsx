'use client'

import React from "react"

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Upload, ArrowRight } from 'lucide-react'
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
import { Scholarship, ScholarshipApplication } from '@/lib/types'

export default function ScholarshipApplicationPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [scholarship, setScholarship] = useState<Scholarship | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    university: '',
    motivation: '',
    attachments: [] as File[],
  })

  useEffect(() => {
    if (!user || user.role === 'guest') {
      toast.error('يجب تسجيل الدخول للتقديم على المنح')
      router.push('/auth/login')
      return
    }
    loadScholarship()
  }, [user])

  const loadScholarship = async () => {
    const scholarships = await localforage.getItem<Scholarship[]>('scholarships')
    if (scholarships) {
      const found = scholarships.find(s => s.id === params.id)
      if (found) {
        setScholarship(found)
      } else {
        toast.error('المنحة غير موجودة')
        router.push('/scholarships')
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      const totalSize = files.reduce((acc, file) => acc + file.size, 0)
      
      if (totalSize > 20 * 1024 * 1024) {
        toast.error('حجم الملفات يجب أن يكون أقل من 20 ميجابايت')
        return
      }
      
      setFormData({ ...formData, attachments: files })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user || !scholarship) {
      return
    }

    const application: ScholarshipApplication = {
      id: Date.now().toString(),
      scholarshipId: scholarship.id,
      name: formData.name,
      phone: formData.phone,
      university: formData.university,
      motivation: formData.motivation,
      attachments: formData.attachments.map(f => f.name),
      createdAt: new Date().toISOString(),
      userId: user.id,
    }

    const applications = await localforage.getItem<ScholarshipApplication[]>('scholarshipApplications') || []
    applications.push(application)
    await localforage.setItem('scholarshipApplications', applications)

    toast.success('تم تقديم طلبك بنجاح! سيتم التواصل معك قريباً.')
    router.push('/scholarships')
  }

  if (!scholarship) {
    return null
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Button variant="ghost" onClick={() => router.back()} className="mb-6">
            <ArrowRight className="ml-2 h-4 w-4" />
            العودة
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="mb-6">
              <CardHeader>
                <Badge className="w-fit mb-2">{scholarship.country}</Badge>
                <CardTitle className="text-3xl">{scholarship.title}</CardTitle>
                <CardDescription className="text-lg">{scholarship.organization}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{scholarship.description}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold mb-2">المبلغ:</p>
                    <p className="text-muted-foreground">{scholarship.amount}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2">آخر موعد:</p>
                    <p className="text-muted-foreground">
                      {new Date(scholarship.deadline).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-semibold mb-2">الشروط:</p>
                  <ul className="space-y-1">
                    {scholarship.eligibility.map((req, i) => (
                      <li key={i} className="flex items-start text-sm">
                        <span className="text-primary ml-2">•</span>
                        <span className="text-muted-foreground">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>نموذج التقديم</CardTitle>
                <CardDescription>
                  املأ المعلومات التالية للتقديم على هذه المنحة
                </CardDescription>
              </CardHeader>
              <CardContent>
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
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="university">الجامعة المفضلة *</Label>
                    <Input
                      id="university"
                      placeholder="اسم الجامعة التي ترغب بالدراسة فيها"
                      value={formData.university}
                      onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="motivation">رسالة التحفيز *</Label>
                    <Textarea
                      id="motivation"
                      placeholder="اكتب عن أهدافك الأكاديمية وسبب استحقاقك لهذه المنحة..."
                      value={formData.motivation}
                      onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                      rows={6}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="attachments">المرفقات (شهادات، سيرة ذاتية - حد أقصى 20MB)</Label>
                    <div className="flex flex-col gap-2">
                      <Input
                        id="attachments"
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        multiple
                        onChange={handleFileChange}
                        className="cursor-pointer"
                      />
                      {formData.attachments.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {formData.attachments.map((file, i) => (
                            <Badge key={i} variant="secondary">
                              {file.name}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <Upload className="ml-2 h-4 w-4" />
                    تقديم الطلب
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
