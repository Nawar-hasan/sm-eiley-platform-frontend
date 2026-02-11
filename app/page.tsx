'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Briefcase, Laptop, GraduationCap, Star, Users, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PlasmaBackground } from '@/components/plasma-background'
import { useEffect, useState } from 'react'

const services = [
  {
    icon: Briefcase,
    title: 'التوظيف',
    description: 'ابحث عن الوظيفة المناسبة أو اعرض مهاراتك لأصحاب العمل',
    href: '/hiring',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Laptop,
    title: 'الأعمال الحرة',
    description: 'تصفح مشاريع العمل الحر أو انشر مشروعك الخاص',
    href: '/freelance',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: GraduationCap,
    title: 'المنح الدراسية',
    description: 'اكتشف فرص المنح الدراسية المتاحة وقدم عليها',
    href: '/scholarships',
    color: 'from-orange-500 to-red-500',
  },
]

const stats = [
  { icon: Users, value: '10,000+', label: 'مستخدم نشط' },
  { icon: Briefcase, value: '5,000+', label: 'فرصة عمل' },
  { icon: TrendingUp, value: '95%', label: 'نسبة النجاح' },
  { icon: Star, value: '4.9/5', label: 'تقييم المستخدمين' },
]

const testimonials = [
  {
    name: 'سارة أحمد',
    role: 'مطورة برمجيات',
    content: 'وجدت وظيفة أحلامي من خلال سمايلي في أقل من أسبوعين!',
    avatar: '👩‍💻',
  },
  {
    name: 'محمد علي',
    role: 'مصمم جرافيك',
    content: 'منصة رائعة للعثور على مشاريع العمل الحر. أنصح بها بشدة!',
    avatar: '👨‍🎨',
  },
  {
    name: 'ليلى حسن',
    role: 'طالبة دكتوراه',
    content: 'حصلت على منحة دراسية كاملة بفضل سمايلي. شكراً جزيلاً!',
    avatar: '👩‍🎓',
  },
]

export default function Page() {
  const [mounted, setMounted] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    setMounted(true)
    setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  return (
    <div className="min-h-screen">
      {mounted && !prefersReducedMotion ? <PlasmaBackground /> : <div className="fixed inset-0 -z-10 bg-gradient-to-br from-background via-background to-primary/5" />}
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-6">
              <div className="relative h-32 w-auto max-w-md mx-auto">
                <img 
                  src="/images/logo.png"
                  alt="سمايلي"
                  className="h-32 w-auto mx-auto object-contain"
                />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              مستقبلك المهني يبدأ{' '}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                من هنا
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-balance">
              منصة شاملة تجمع فرص التوظيف والعمل الحر والمنح الدراسية في مكان واحد
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="text-lg">
                <Link href="/auth/signup">
                  ابدأ الآن
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg bg-transparent">
                <Link href="/services">استكشف الخدمات</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">خدماتنا</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              كل ما تحتاجه لبناء مستقبل مهني وأكاديمي ناجح
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={service.href}>
                  <Card className="p-8 h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50 group">
                    <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">ماذا يقول مستخدمونا</h2>
            <p className="text-xl text-muted-foreground">
              قصص نجاح حقيقية من مجتمع سمايلي
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full bg-card/50 backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{testimonial.avatar}</div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="p-12 text-center bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border-2 border-primary/20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              جاهز للبدء؟
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              انضم إلى آلاف المستخدمين الذين حققوا أهدافهم من خلال سمايلي
            </p>
            <Button size="lg" asChild className="text-lg">
              <Link href="/auth/signup">
                سجل الآن مجاناً
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Link>
            </Button>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
