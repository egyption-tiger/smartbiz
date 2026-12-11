// IconType: نوع بيمثّل أي أيقونة جاية من react-icons
import type { IconType } from 'react-icons'

// عنصر فرعي داخل القايمة المنسدلة (زي "News Carousel" تحت "News")
export interface NavChild {
  label: string // النص اللي بيظهر في المنيو
  path: string // الرابط اللي بيروحله
}

// عنصر رئيسي في المنيو
export interface NavItem {
  label: string
  path: string
  // العلامة ? معناها اختياري: مش كل عنصر ليه قايمة منسدلة
  children?: NavChild[]
}

// رابط عادي في الفوتر
export interface FooterLink {
  label: string
  path: string
}

// أيقونة سوشيال ميديا: بنخزّن الأيقونة نفسها كـ Component جوه البيانات
export interface SocialLink {
  label: string // بنستخدمه في aria-label لقارئات الشاشة
  href: string
  icon: IconType
}

// خدمة (كارت في قسم Services)
export interface Service {
  id: number
  title: string
  description: string
  icon: IconType // الأيقونة نفسها (Component) مش نص، لأن البيانات هنا في الكود
}

// مشروع في المعرض
export interface Project {
  id: number
  title: string
  category: string // بنستخدمه في الفلتر
  image: string // مسار الصورة
}

// عضو فريق
export interface TeamMember {
  id: number
  name: string
  role: string
  image: string
}

// رأي عميل
export interface Testimonial {
  id: number
  name: string
  role: string
  rating: number // من 1 لـ 5
  text: string
}

// مقال
export interface Post {
  id: number
  title: string
  category: string
  author: string
  date: string
  image: string
  excerpt: string
}

// لوجو شركة
export interface Brand {
  id: number
  name: string
  logo: string
}

// خطوة في Working Process
export interface ProcessStep {
  id: number
  title: string
  description: string
  icon: IconType
}