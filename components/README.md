# دليل المكونات - Components Guide

## المكونات المخصصة

### Navbar
**الموقع**: `components/navbar.tsx`

شريط التنقل الرئيسي مع تأثير glassmorphism.

**الميزات**:
- تأثير glassmorphism عند التمرير
- قائمة موبايل (hamburger menu) مع Sheet
- دعم RTL كامل
- عرض معلومات المستخدم
- مبدل الثيم (فاتح/داكن)
- روابط تنقل ديناميكية

**الاستخدام**:
```tsx
import { Navbar } from '@/components/navbar'

<Navbar />
```

---

### Footer
**الموقع**: `components/footer.tsx`

تذييل شامل مع روابط ونموذج اشتراك.

**الميزات**:
- روابط المنصة والشركة
- أيقونات وسائل التواصل الاجتماعي
- نموذج اشتراك في النشرة البريدية (frontend-only)
- تصميم متجاوب

**الاستخدام**:
```tsx
import { Footer } from '@/components/footer'

<Footer />
```

---

### PlasmaBackground
**الموقع**: `components/plasma-background.tsx`

خلفية متحركة بتأثير البلازما باستخدام Canvas API.

**الميزات**:
- حركة سلسة ومتدرجة
- ألوان متناسقة مع اللوغو (أزرق، سماوي، برتقالي)
- يحترم `prefers-reduced-motion`
- يعمل تلقائياً عند التحميل
- أداء محسّن

**المكونات**:
1. `PlasmaBackground`: النسخة المتحركة (Canvas)
2. `PlasmaBackgroundFallback`: نسخة ثابتة (CSS gradient)

**الاستخدام**:
```tsx
import { PlasmaBackground, PlasmaBackgroundFallback } from '@/components/plasma-background'

// للنسخة المتحركة
<PlasmaBackground />

// للنسخة الثابتة (موبايل أو reduced motion)
<PlasmaBackgroundFallback />
```

---

### ThemeProvider
**الموقع**: `components/theme-provider.tsx`

مزود سياق الثيم لدعم الوضع الفاتح/الداكن.

**الاستخدام**:
```tsx
import { ThemeProvider } from '@/components/theme-provider'

<ThemeProvider
  attribute="class"
  defaultTheme="dark"
  enableSystem
  disableTransitionOnChange
>
  {children}
</ThemeProvider>
```

---

## مكونات UI (shadcn/ui)

### المكونات المتوفرة

**الموقع**: `components/ui/`

جميع مكونات shadcn/ui المثبتة:

#### النماذج
- **Button**: `ui/button.tsx`
- **Input**: `ui/input.tsx`
- **Textarea**: `ui/textarea.tsx`
- **Label**: `ui/label.tsx`
- **Checkbox**: `ui/checkbox.tsx`
- **RadioGroup**: `ui/radio-group.tsx`
- **Select**: `ui/select.tsx`

#### العرض
- **Card**: `ui/card.tsx`
- **Badge**: `ui/badge.tsx`
- **Avatar**: `ui/avatar.tsx`
- **Separator**: `ui/separator.tsx`

#### التنقل
- **Sheet**: `ui/sheet.tsx` (قائمة جانبية)
- **Dialog**: `ui/dialog.tsx` (نافذة منبثقة)
- **DropdownMenu**: `ui/dropdown-menu.tsx`
- **Tabs**: `ui/tabs.tsx`

#### التغذية الراجعة
- **Toast** (Sonner): يتم استيراده من `sonner`
- **Progress**: `ui/progress.tsx`

### أمثلة الاستخدام

#### Button
```tsx
import { Button } from '@/components/ui/button'

<Button variant="default">زر افتراضي</Button>
<Button variant="outline">زر محدد</Button>
<Button variant="ghost">زر شفاف</Button>
<Button size="lg">زر كبير</Button>
```

#### Card
```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

<Card>
  <CardHeader>
    <CardTitle>العنوان</CardTitle>
    <CardDescription>الوصف</CardDescription>
  </CardHeader>
  <CardContent>
    المحتوى هنا
  </CardContent>
</Card>
```

#### Dialog
```tsx
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'

<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>العنوان</DialogTitle>
      <DialogDescription>الوصف</DialogDescription>
    </DialogHeader>
    المحتوى
  </DialogContent>
</Dialog>
```

#### Toast (Sonner)
```tsx
import { toast } from 'sonner'

toast.success('تم بنجاح!')
toast.error('حدث خطأ')
toast.info('معلومة')
```

---

## السياقات (Contexts)

### AuthContext
**الموقع**: `lib/auth-context.tsx`

سياق المصادقة وإدارة المستخدم.

**الخطافات**:
```tsx
import { useAuth } from '@/lib/auth-context'

const { user, login, signup, logout, continueAsGuest, isLoading } = useAuth()
```

**الواجهة**:
- `user`: معلومات المستخدم الحالي أو null
- `login(phone, password)`: تسجيل الدخول
- `signup(data)`: إنشاء حساب جديد
- `logout()`: تسجيل الخروج
- `continueAsGuest()`: الدخول كزائر
- `isLoading`: حالة التحميل

---

## أفضل الممارسات

### 1. استخدام المكونات المشتركة
دائماً استخدم المكونات من `components/ui/` بدلاً من إنشاء مكونات HTML مخصصة.

### 2. التصميم المتجاوب
استخدم Tailwind classes المتجاوبة:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

### 3. إمكانية الوصول
تأكد من إضافة:
- علامات ARIA
- Labels للنماذج
- Alt text للصور
- دعم لوحة المفاتيح

### 4. RTL
جميع المكونات مصممة لدعم RTL. استخدم:
- `mr-*` للهامش الأيمن
- `ml-*` للهامش الأيسر
- Tailwind سيعكسها تلقائياً في RTL

### 5. الثيم
استخدم semantic tokens من الثيم:
```tsx
<div className="bg-background text-foreground">
<Button className="bg-primary text-primary-foreground">
```

---

## إضافة مكونات جديدة

لإضافة مكون shadcn/ui جديد:

```bash
pnpm dlx shadcn@latest add [component-name]
```

مثال:
```bash
pnpm dlx shadcn@latest add accordion
```

---

## ملاحظات مهمة

1. **الأيقونات**: استخدم `lucide-react` فقط
2. **الحركات**: استخدم `framer-motion` للتحريكات
3. **الأنماط**: Tailwind CSS + CSS variables للثيم
4. **الخطوط**: Cairo للعناوين، Tajawal للنص
5. **RTL**: مفعّل افتراضياً في `app/layout.tsx`

---

## الدعم

للمزيد من المعلومات:
- [shadcn/ui Docs](https://ui.shadcn.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Framer Motion Docs](https://www.framer.com/motion)
- [Lucide Icons](https://lucide.dev)
