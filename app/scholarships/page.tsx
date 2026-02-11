'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { GraduationCap, Search, MapPin, Calendar, DollarSign } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import localforage from 'localforage'
import { Scholarship } from '@/lib/types'
import { seedScholarships } from '@/lib/seed-data'

export default function ScholarshipsPage() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([])
  const [filteredScholarships, setFilteredScholarships] = useState<Scholarship[]>([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadScholarships()
  }, [])

  useEffect(() => {
    filterScholarshipsList()
  }, [scholarships, searchTerm])

  const loadScholarships = async () => {
    let storedScholarships = await localforage.getItem<Scholarship[]>('scholarships')
    
    if (!storedScholarships || storedScholarships.length === 0) {
      storedScholarships = seedScholarships
      await localforage.setItem('scholarships', storedScholarships)
    }
    
    setScholarships(storedScholarships)
  }

  const filterScholarshipsList = () => {
    let filtered = [...scholarships]

    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredScholarships(filtered)
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-orange-500/10 via-red-500/5 to-background">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GraduationCap className="h-16 w-16 mx-auto mb-4 text-orange-500" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4">المنح الدراسية</h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              اكتشف فرص المنح الدراسية المتاحة وحقق حلمك الأكاديمي
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="py-8 px-4 border-b bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="ابحث عن منح دراسية..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
        </div>
      </section>

      {/* Scholarships List */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {filteredScholarships.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">لا توجد منح مطابقة</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredScholarships.map((scholarship, index) => (
                <motion.div
                  key={scholarship.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all flex flex-col">
                    <CardHeader>
                      <Badge className="w-fit mb-2">{scholarship.country}</Badge>
                      <CardTitle className="text-xl">{scholarship.title}</CardTitle>
                      <CardDescription>{scholarship.organization}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                        {scholarship.description}
                      </p>
                      <div className="space-y-2">
                        {scholarship.amount && (
                          <div className="flex items-center text-sm">
                            <DollarSign className="h-4 w-4 ml-2 text-green-500" />
                            <span className="font-semibold">{scholarship.amount}</span>
                          </div>
                        )}
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4 ml-2" />
                          آخر موعد: {new Date(scholarship.deadline).toLocaleDateString('ar-SA')}
                        </div>
                        <div className="pt-2">
                          <p className="text-xs text-muted-foreground mb-2">الشروط:</p>
                          <ul className="text-xs space-y-1">
                            {scholarship.eligibility.slice(0, 2).map((req, i) => (
                              <li key={i} className="flex items-start">
                                <span className="text-primary ml-2">•</span>
                                <span className="text-muted-foreground">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <Button asChild className="w-full mt-4">
                        <Link href={`/scholarships/apply/${scholarship.id}`}>
                          تقديم طلب
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
