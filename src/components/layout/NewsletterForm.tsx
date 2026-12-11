// type FormEvent: بنستورد النوع بس (TypeScript) عشان نحدد نوع الـ event في الـ submit
import { useState, type FormEvent } from 'react'
import { FiChevronsRight } from 'react-icons/fi'
import { subscribeToNewsletter } from '../../lib/newsletter'

// الحالات الممكنة للفورم: union type يمنع كتابة قيمة غلط بالغلط
type Status = 'idle' | 'loading' | 'success' | 'error'

// تعبير نمطي بسيط للتأكد إن الإيميل بالشكل: نص@نص.نص
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function NewsletterForm() {
  // كل حقل في الفورم ليه state: ده اسمه Controlled Component
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false) // موافقة سياسة الخصوصية
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('') // رسالة النجاح أو الخطأ

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    // بيمنع السلوك الافتراضي للفورم (إعادة تحميل الصفحة)
    e.preventDefault()
    // لو فيه إرسال شغال دلوقتي ماننفذش تاني (يمنع الضغط المتكرر)
    if (status === 'loading') return

    // تحقق 1: شكل الإيميل
    if (!EMAIL_REGEX.test(email.trim())) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      return
    }
    // تحقق 2: الموافقة على السياسة
    if (!agreed) {
      setStatus('error')
      setMessage('Please accept the privacy & policy.')
      return
    }

    setStatus('loading')
    setMessage('')

    // الإرسال الفعلي لـ Supabase
    const result = await subscribeToNewsletter(email)

    setStatus(result.ok ? 'success' : 'error')
    setMessage(result.message)

    // لو نجح نفضّي الحقول
    if (result.ok) {
      setEmail('')
      setAgreed(false)
    }
  }

  return (
    // noValidate: بنقفل رسائل المتصفح الافتراضية عشان رسائلنا إحنا هي اللي تظهر
    <form onSubmit={handleSubmit} noValidate>
      <div className="relative">
        {/* sr-only: الـ label مخفي بصرياً لكن قارئات الشاشة بتقراه (accessibility) */}
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          // onChange بيحدّث الـ state مع كل حرف بيتكتب
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email here*"
          className="w-full border-b border-white/20 bg-transparent py-3 pr-10 text-sm text-white placeholder:text-white/50 focus:border-brand focus:outline-none"
        />
        {/* زرار الإرسال متموضع فوق الحقل على اليمين */}
        <button
          type="submit"
          disabled={status === 'loading'}
          aria-label="Subscribe"
          className="absolute right-0 top-1/2 -translate-y-1/2 text-white transition-colors hover:text-brand disabled:opacity-50"
        >
          <FiChevronsRight size={20} />
        </button>
      </div>

      {/* مربع الموافقة: بنربطه بالـ state */}
      <label className="mt-4 flex cursor-pointer items-start gap-2 text-xs">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 accent-brand"
        />
        I have read the privacy &amp; policy
      </label>

      {/* رسالة الحالة: role="status" بيخلّي قارئ الشاشة ينطقها لما تظهر */}
      {(status === 'loading' || message) && (
        <p
          role="status"
          className={`mt-3 text-sm ${
            status === 'success' ? 'text-green-400' : 'text-brand'
          }`}
        >
          {status === 'loading' ? 'Sending...' : message}
        </p>
      )}
    </form>
  )
}