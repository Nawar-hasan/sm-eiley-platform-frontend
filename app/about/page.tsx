'use client'

import { motion } from 'framer-motion'
import { Target, Users, Lightbulb, Heart, Award, TrendingUp } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'

const values = [
  {
    icon: Target,
    title: 'الشفافية',
    description: 'نؤمن بالشفافية الكاملة في جميع تعاملاتنا مع المستخدمين والشركاء',
  },
  {
    icon: Users,
    title: 'المجتمع',
    description: 'نبني مجتمعاً داعماً يساعد الجميع على تحقيق أهدافهم المهنية والأكاديمية',
  },
  {
    icon: Lightbulb,
    title: 'الابتكار',
    description: 'نسعى دائماً لتقديم حلول مبتكرة تسهل رحلة البحث عن الفرص',
  },
  {
    icon: Heart,
    title: 'الجودة',
    description: 'نحرص على تقديم أعلى جودة في الخدمات والمحتوى المقدم لمستخدمينا',
  },
  {
    icon: Award,
    title: 'التميز',
    description: 'نهدف لأن نكون المنصة الأولى والأفضل في العالم العربي',
  },
  {
    icon: TrendingUp,
    title: 'النمو',
    description: 'ندعم نمو وتطور مستخدمينا في مسيرتهم المهنية والأكاديمية',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />

      <div className="container mx-auto px-4 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">من نحن</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              سمايلي هي منصة شاملة تهدف إلى ربط الباحثين عن الفرص بأحلامهم المهنية والأكاديمية
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8 bg-card/80 backdrop-blur-sm">
              <h2 className="text-3xl font-bold mb-4 text-primary">رؤيتنا</h2>
              <p className="text-muted-foreground leading-relaxed">
                أن نكون المنصة الرائدة في العالم العربي التي تجمع فرص التوظيف والعمل الحر
                والمنح الدراسية في مكان واحد، مما يسهل على الأفراد الوصول إلى فرصهم المثالية
                وتحقيق طموحاتهم.
              </p>
            </Card>

            <Card className="p-8 bg-card/80 backdrop-blur-sm">
              <h2 className="text-3xl font-bold mb-4 text-accent">رسالتنا</h2>
              <p className="text-muted-foreground leading-relaxed">
                نسعى لتمكين الأفراد من خلال توفير منصة سهلة الاستخدام تربطهم بفرص العمل
                والمشاريع الحرة والمنح الدراسية المناسبة، مع توفير أدوات وموارد تساعدهم على
                بناء مستقبل مهني وأكاديمي ناجح.
              </p>
            </Card>
          </div>

          {/* Our Story */}
          <Card className="p-8 mb-16 bg-card/80 backdrop-blur-sm">
            <h2 className="text-3xl font-bold mb-6">قصتنا</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                انطلقت سمايلي من فكرة بسيطة: لماذا يجب على الباحثين عن الفرص التنقل بين
                عشرات المنصات المختلفة للعثور على ما يبحثون عنه؟
              </p>
              <p>
                في عام 2026، قررنا إنشاء منصة شاملة تجمع كل ما يحتاجه الفرد في مسيرته
                المهنية والأكاديمية. من التوظيف إلى العمل الحر، ومن المنح الدراسية إلى
                فرص التطوير المهني.
              </p>
              <p>
                اليوم، نفخر بخدمة آلاف المستخدمين في جميع أنحاء العالم العربي، ونستمر في
                تطوير منصتنا لتلبية احتياجاتهم المتزايدة.
              </p>
            </div>
          </Card>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center mb-12">قيمنا</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full bg-card/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Team */}
          <Card className="p-8 text-center bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border-2 border-primary/20">
            <h2 className="text-3xl font-bold mb-4">انضم إلى رحلتنا</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              نحن في سمايلي نؤمن بقوة المجتمع. انضم إلينا اليوم وكن جزءاً من قصة نجاح
              تتشكل كل يوم.
            </p>
          </Card>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
