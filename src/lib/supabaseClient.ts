import { createClient } from '@supabase/supabase-js'

// بنقرأ القيم من .env.local (Vite بيستبدلها وقت البناء)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// حماية: لو نسينا نعمل .env.local نطلع رسالة واضحة بدل خطأ غامض
if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase env variables are missing. Check .env.local')
}

// بننشئ client واحد بس ونصدّره، وكل المشروع يستخدمه
// ده اللي بنكلم بيه قاعدة البيانات: supabase.from('table').insert(...)
export const supabase = createClient(supabaseUrl, supabaseKey)