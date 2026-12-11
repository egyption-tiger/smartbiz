// كل interface بيطابق أعمدة جدول في Supabase بنفس الأسماء بالظبط
// "string | null" معناها: العمود ممكن يبقى فاضي في الجدول

export interface Service {
  id: number
  created_at: string
  title: string
  description: string | null
  icon_key: string | null // اسم الأيقونة كنص، والكود بيحوّله لأيقونة react-icons
  sort_order: string | null
}

export interface Project {
  id: number
  created_at: string
  title: string
  category: string | null // بيستخدمها فلتر المعرض
  image_url: string | null
  sort_order: string | null
}

export interface TeamMember {
  id: number
  created_at: string
  name: string
  role: string | null
  image_url: string | null
  sort_order: string | null
}

export interface Testimonial {
  id: number
  created_at: string
  name: string
  role: string | null
  rating: string | null // نص زي "5"، هنحوّله لرقم وقت العرض
  text: string | null
  sort_order: string | null
}

export interface Post {
  id: number
  created_at: string
  title: string
  category: string | null
  author: string | null
  published_at: string | null // تاريخ نصي بصيغة 2023-02-18
  image_url: string | null
  excerpt: string | null
}

export interface Brand {
  id: number
  created_at: string
  name: string
  logo_url: string | null
  sort_order: string | null
}

export interface ProcessStep {
  id: number
  created_at: string
  title: string
  description: string | null
  icon_key: string | null
  sort_order: string | null
}