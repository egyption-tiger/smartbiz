import type { ReactNode } from 'react'

// بيعرض "Loading" أو رسالة خطأ بدل المحتوى لحد ما الداتا توصل من Supabase
// بنستخدمه في كل قسم بياخد بياناته من الداتابيز، فمنكررش نفس الـ if في كل مكان
interface DataBoundaryProps {
  loading: boolean
  error: string | null
  light?: boolean // true لو خلفية القسم سودا
  children: ReactNode
}

export default function DataBoundary({ loading, error, light = false, children }: DataBoundaryProps) {
  if (loading) {
    return (
      <p role="status" className={`py-10 text-center ${light ? 'text-white/70' : 'text-gray-500'}`}>
        Loading...
      </p>
    )
  }

  if (error) {
    return (
      <p role="alert" className="py-10 text-center text-brand">
        Could not load data. Please try again later.
      </p>
    )
  }

  return <>{children}</>
}