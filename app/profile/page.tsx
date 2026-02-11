'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { User, Mail, Phone, MapPin, Briefcase, FileText, LogOut, Edit } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { candidateProfileData, freelancerProfileData, applicationsData } from '@/lib/storage'
import { toast } from 'sonner'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [candidateProfile, setCandidateProfile] = useState<any>(null)
  const [freelancerProfile, setFreelancerProfile] = useState<any>(null)
  const [applications, setApplications] = useState<any[]>([])

  useEffect(() => {
    setMounted(true)
    if (!user) {
      router.push('/auth/login')
      return
    }

    // Load user profiles
    const candidates = candidateProfileData.getAll()
    const freelancers = freelancerProfileData.getAll()
    const userCandidate = candidates.find(c => c.userId === user.id)
    const userFreelancer = freelancers.find(f => f.userId === user.id)
    
    setCandidateProfile(userCandidate)
    setFreelancerProfile(userFreelancer)
    setApplications(applicationsData.get(user.id))
  }, [user, router])

  const handleLogout = () => {
    logout()
    toast.success('تم تسجيل الخروج بنجاح')
    router.push('/')
  }

  if (!mounted || !user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />

      <div className="container mx-auto px-4 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile Header */}
          <Card className="p-8 mb-8 bg-card/80 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl font-bold text-white">
                  {user.fullName.charAt(0)}
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-2">{user.fullName}</h1>
                  <div className="flex flex-col gap-2 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{user.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{user.email || 'لم يتم إضافة البريد الإلكتروني'}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => router.push('/profile/edit')}>
                  <Edit className="ml-2 h-4 w-4" />
                  تعديل الملف الشخصي
                </Button>
                <Button variant="destructive" onClick={handleLogout}>
                  <LogOut className="ml-2 h-4 w-4" />
                  تسجيل الخروج
                </Button>
              </div>
            </div>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="overview" dir="rtl">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
              <TabsTrigger value="profiles">الملفات الشخصية</TabsTrigger>
              <TabsTrigger value="applications">
                التقديمات ({applications.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 bg-card/80 backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{applications.filter(a => a.jobId).length}</div>
                      <div className="text-sm text-muted-foreground">تقديمات وظيفية</div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-card/80 backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{applications.filter(a => a.projectId).length}</div>
                      <div className="text-sm text-muted-foreground">مشاريع العمل الحر</div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-card/80 backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <User className="h-6 w-6 text-green-500" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{applications.filter(a => a.scholarshipId).length}</div>
                      <div className="text-sm text-muted-foreground">طلبات المنح</div>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="profiles">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-card/80 backdrop-blur-sm">
                  <h3 className="text-xl font-bold mb-4">ملف الباحث عن عمل</h3>
                  {candidateProfile ? (
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-muted-foreground">العنوان الوظيفي</div>
                        <div className="font-semibold">{candidateProfile.jobTitle}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">الخبرة</div>
                        <div>{candidateProfile.experience} سنوات</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">المهارات</div>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {candidateProfile.skills.slice(0, 5).map((skill: string) => (
                            <span key={skill} className="px-2 py-1 rounded-md bg-primary/10 text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Button variant="outline" onClick={() => router.push('/hiring')}>
                        عرض الملف الكامل
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">لم يتم إنشاء ملف باحث عن عمل بعد</p>
                      <Button onClick={() => router.push('/hiring')}>
                        إنشاء ملف الآن
                      </Button>
                    </div>
                  )}
                </Card>

                <Card className="p-6 bg-card/80 backdrop-blur-sm">
                  <h3 className="text-xl font-bold mb-4">ملف المستقل</h3>
                  {freelancerProfile ? (
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-muted-foreground">التخصص</div>
                        <div className="font-semibold">{freelancerProfile.title}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">سعر الساعة</div>
                        <div>{freelancerProfile.hourlyRate} ريال</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">التقييم</div>
                        <div>⭐ {freelancerProfile.rating}/5</div>
                      </div>
                      <Button variant="outline" onClick={() => router.push('/freelance')}>
                        عرض الملف الكامل
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">لم يتم إنشاء ملف مستقل بعد</p>
                      <Button onClick={() => router.push('/freelance')}>
                        إنشاء ملف الآن
                      </Button>
                    </div>
                  )}
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="applications">
              <Card className="p-6 bg-card/80 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-6">سجل التقديمات</h3>
                {applications.length > 0 ? (
                  <div className="space-y-4">
                    {applications.map((app, index) => (
                      <div key={index} className="p-4 rounded-lg border">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold">
                              {app.jobId ? 'تقديم وظيفي' : app.projectId ? 'مشروع عمل حر' : 'طلب منحة'}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {new Date(app.appliedAt).toLocaleDateString('ar-SA')}
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            عرض التفاصيل
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">لا توجد تقديمات بعد</p>
                    <Button onClick={() => router.push('/services')}>
                      ابدأ التصفح
                    </Button>
                  </div>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
