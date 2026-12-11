import { supabase } from './supabaseClient'

// اسم الـ bucket في Supabase Storage (للصور اللي هترفعها بعد كده)
const BUCKET = 'site-images'

// بتحوّل المسار المخزّن في الجدول لرابط صالح للعرض في <img>
// - لو المسار بيبدأ بـ "/" أو "http" يبقى جاهز (صورة محلية في public أو رابط كامل)
// - غير كده بنعتبره مسار جوه Supabase Storage ونجيب رابطه العام
export function imageUrl(path: string | null | undefined): string {
  if (!path) return ''
  if (path.startsWith('/') || path.startsWith('http')) return path

  // getPublicUrl عملية محلية بتركّب الرابط من غير ما تكلّم السيرفر، فمفيش await
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
  return data.publicUrl
}