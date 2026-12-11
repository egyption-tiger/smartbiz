import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

// الأشكال المسموحة للزرار (union type): أي قيمة تانية TypeScript هيرفضها
type ButtonVariant = 'primary' | 'light'

interface ButtonProps {
  children: ReactNode // ReactNode: أي حاجة React تقدر تعرضها (نص، أيقونة، عناصر)
  to?: string // لو اتحدد، الزرار بيتحول لرابط يودّي لصفحة
  variant?: ButtonVariant
  type?: 'button' | 'submit' // submit: لو الزرار جوه فورم
  onClick?: () => void
  disabled?: boolean
  arrow?: boolean // نعرض السهم ولا لأ
}

// الكلاسات المشتركة بين كل الأشكال
const base =
  'inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wide transition-colors disabled:opacity-50'

// Record<ButtonVariant, string>: كل شكل لازم يكون ليه كلاسات، وإلا TypeScript يعترض
const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  light: 'bg-white text-dark hover:bg-brand hover:text-white',
}

export default function Button({
  children,
  to,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  arrow = true,
}: ButtonProps) {
  const className = `${base} ${variants[variant]}`

  // المحتوى متكرر في الحالتين، فبنكتبه مرة واحدة
  const content = (
    <>
      {children}
      {arrow && <FiArrowRight size={14} />}
    </>
  )

  // لو فيه to نرجّع Link (تنقل من غير reload)، وإلا زرار عادي
  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={className}>
      {content}
    </button>
  )
}