import { supabase } from './supabaseClient'

// شكل النتيجة اللي بترجع للفورم: نجح ولا لأ + رسالة تتعرض للمستخدم
export interface SubmitResult {
  ok: boolean
  message: string
}

// async: لأن الإرسال بيستنى رد من السيرفر
export async function subscribeToNewsletter(email: string): Promise<SubmitResult> {
  // trim: يشيل المسافات، toLowerCase: يوحّد الحروف
  // عشان "A@x.com" و "a@x.com" يتحسبوا إيميل واحد في الـ unique
  const cleanEmail = email.trim().toLowerCase()

  // بنضيف صف جديد في جدول المشتركين، ومن غير .select() لأن الزائر مالوش صلاحية قراءة
  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert({ email: cleanEmail })

  if (error) {
    // 23505 = كود Postgres لانتهاك الـ unique (الإيميل مسجّل قبل كده)
    // بنرد برسالة نجاح عادية، عشان محدش يقدر يعرف إيميلات الناس المسجّلة عندنا
    if (error.code === '23505') {
      return { ok: true, message: 'Thanks! You are subscribed.' }
    }
    // أي خطأ تاني: نطبعه للمطوّر في الـ Console ونعرض للمستخدم رسالة عامة
    console.error('Newsletter error:', error)
    return { ok: false, message: 'Something went wrong. Please try again.' }
  }

  return { ok: true, message: 'Thanks! You are subscribed.' }
}