import { useState, type ChangeEvent, type FormEvent } from 'react'
import Button from './Button'
import { sendContactMessage } from '../../lib/contact'

interface ContactFormProps {
  // true: حقول شفافة للخلفيات السودا (الـ Hero)، false: حقول فاتحة للخلفيات البيضا
  dark?: boolean
}

// الحالة الابتدائية للفورم (كل الحقول فاضية)
const emptyForm = { name: '', email: '', phone: '', message: '' }
// بنستنتج نوع البيانات من الكائن نفسه بدل ما نكتب interface تاني
type ContactFormData = typeof emptyForm

type Status = 'idle' | 'loading' | 'success' | 'error'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// رقم تليفون: أرقام ومسافات وأقواس و + و - وطوله 7 على الأقل
const PHONE_REGEX = /^[+\d\s()-]{7,}$/

export default function ContactForm({ dark = true }: ContactFormProps) {
  // كل بيانات الفورم في state واحد (كائن)، بدل state لكل حقل
  const [form, setForm] = useState<ContactFormData>(emptyForm)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  // دالة واحدة لكل الحقول: بتعتمد على خاصية name في كل input
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    // [name]: value هو computed property، بيحدّث الحقل اللي اسمه name بس ويسيب الباقي
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // بتعرض رسالة خطأ للمستخدم
  const fail = (text: string) => {
    setStatus('error')
    setMessage(text)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault() // نمنع إعادة تحميل الصفحة
    if (status === 'loading') return // نمنع الضغط المتكرر أثناء الإرسال

    // التحقق من الحقول بالترتيب، وأول خطأ بيوقف العملية
    if (!form.name.trim()) return fail('Please enter your name.')
    if (!EMAIL_REGEX.test(form.email.trim())) return fail('Please enter a valid email address.')
    if (!PHONE_REGEX.test(form.phone.trim())) return fail('Please enter a valid phone number.')
    if (!form.message.trim()) return fail('Please write your message.')

    setStatus('loading')
    setMessage('')

    // الإرسال الفعلي لـ Supabase
    const result = await sendContactMessage(form)
    setStatus(result.ok ? 'success' : 'error')
    setMessage(result.message)

    // لو نجح نفضّي الفورم
    if (result.ok) setForm(emptyForm)
  }

  // ستايل الحقول بيتغير حسب الخلفية (dark / light)
  const fieldClass = `w-full rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand ${
    dark
      ? 'bg-white/10 text-white placeholder:text-white/60'
      : 'bg-gray-100 text-dark placeholder:text-gray-500'
  }`

  return (
    // noValidate: بنقفل رسائل المتصفح الافتراضية عشان رسائلنا هي اللي تظهر
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name*" aria-label="Name" className={fieldClass} />
      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email*" aria-label="Email" className={fieldClass} />
      <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="Phone*" aria-label="Phone" className={fieldClass} />
      <textarea name="message" rows={4} value={form.message} onChange={handleChange} placeholder="Your Message" aria-label="Your message" className={fieldClass} />

      <Button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </Button>

      {/* رسالة النجاح أو الخطأ */}
      {message && (
        <p role="status" className={`text-sm ${status === 'success' ? 'text-green-400' : 'text-brand'}`}>
          {message}
        </p>
      )}
    </form>
  )
}