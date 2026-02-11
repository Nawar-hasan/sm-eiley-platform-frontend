'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Briefcase, Laptop, GraduationCap, CheckCircle2, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const services = [
  {
    icon: Briefcase,
    title: 'التوظيف',
    description: 'منصة التوظيف المتكاملة التي تربط بين الباحثين عن عمل وأصحاب العمل',
    color: 'from-blue-500 to-cyan-500',
    href: '/hiring',
    features: [
      'إنشاء ملف شخصي احترافي',
      'رفع السيرة الذاتية',
      'تصفح فرص العمل',
      'تواصل مباشر مع الشركات',
    ],
  },
  {
    icon: Laptop,
    title: 'الأعمال الحرة',
    description: 'سوق العمل الحر حيث يلتقي المستقلون مع العملاء لإنجاز المشاريع',
    color: 'from-purple-500 to-pink-500',
    href: '/freelance',
    features: [
      'نشر المشاريع بسهولة',
      'تصفح آلاف المستقلين',
      'نظام دفع آمن',
      'تقييمات ومراجعات',
    ],
  },
  {
    icon: GraduationCap,
    title: 'المنح الدراسية',
    description: 'دليلك الشامل لفرص المنح الدراسية المحلية والدولية',
    color: 'from-orange-500 to-red-500',
    href: '/scholarships',
    features: [
      'آلاف المنح الدراسية',
      'تقديم طلبات مباشرة',
      'تنبيهات بالمواعيد',
      'دعم كامل للطلاب',
    ],
  },
]

export default function ServicesPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-4">خدماتنا</h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              منصة شاملة تجمع كل ما تحتاجه لتطوير مسيرتك المهنية والأكاديمية
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col border-2 hover:border-primary/50 transition-all">
                  <CardHeader>
                    <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}>
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <ul className="space-y-3 flex-1 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <CheckCircle2 className="h-5 w-5 text-primary ml-2 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="w-full">
                      <Link href={service.href}>
                        استكشف الآن
                        <ArrowLeft className="mr-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">لماذا سمايلي؟</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              نقدم تجربة متكاملة ومميزة لجميع مستخدمينا
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'سهولة الاستخدام',
                description: 'واجهة بسيطة وسلسة لجميع الفئات',
              },
              {
                title: 'أمان وموثوقية',
                description: 'حماية كاملة لبياناتك ومعلوماتك',
              },
              {
                title: 'دعم فني',
                description: 'فريق دعم متاح لمساعدتك دائماً',
              },
              {
                title: 'مجاني تماماً',
                description: 'جميع الخدمات الأساسية مجانية',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center h-full">
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">ابدأ رحلتك معنا اليوم</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              انضم إلى آلاف المستخدمين الذين يستخدمون سمايلي لتحقيق أهدافهم
            </p>
            <Button size="lg" asChild>
              <Link href="/auth/signup">
                سجل الآن مجاناً
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
