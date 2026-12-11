import { supabase } from './supabaseClient'
import type { SubmitResult } from './newsletter'

// شكل البيانات اللي الفورم بيبعتها
export interface ContactPayload {
  name: string
  email: string
  phone: string
  message: string
}

// بتحفظ رسالة التواصل في جدول contact_messages
export async function sendContactMessage(payload: ContactPayload): Promise<SubmitResult> {
  // مفيش .select() بعد insert لأن الزائر (anon) صلاحيته إضافة بس مش قراءة
  const { error } = await supabase.from('contact_messages').insert({
    name: payload.name.trim(),
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim() || null, // لو فاضي نخزّنه null
    message: payload.message.trim(),
  })

  if (error) {
    console.error('Contact form error:', error)
    return { ok: false, message: 'Something went wrong. Please try again.' }
  }

  return { ok: true, message: 'Thank you! We received your message and will contact you soon.' }
}