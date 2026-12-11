import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

// شكل النتيجة اللي الـ Hook بيرجّعها لأي Component
interface TableState<T> {
  data: T[] // الصفوف
  loading: boolean // لسه بيحمّل؟
  error: string | null // رسالة الخطأ لو فشل
}

// كاش بسيط: لو نفس الجدول اتطلب قبل كده، بنستخدم نتيجته بدل ما نكلم Supabase تاني
// فالتنقل بين الصفحات بيبقى فوري
const cache = new Map<string, unknown[]>()

// ترتيب الصفوف: sort_order نص فبنحوله لرقم، ولو فاضي بنرتّب بالـ id
const orderOf = (row: { id: number; sort_order?: string | null }) =>
  Number(row.sort_order ?? row.id)

// <T extends {...}>: Hook عام (generic) بيشتغل مع أي جدول، وT هو نوع الصف
// زي useTable<Service>('services') فنعرف إن data عبارة عن Service[]
export function useTable<T extends { id: number; sort_order?: string | null }>(
  table: string,
): TableState<T> {
  const cached = cache.get(table) as T[] | undefined

  const [state, setState] = useState<TableState<T>>({
    data: cached ?? [],
    loading: !cached, // لو معانا كاش مفيش تحميل
    error: null,
  })

  useEffect(() => {
    if (cache.has(table)) return // معانا النتيجة بالفعل

    // cancelled: لو الـ Component اتمسح قبل ما الرد يوصل ما نحدّثش الـ state
    let cancelled = false

    async function load() {
      // select('*'): هات كل الأعمدة. الزائر عنده صلاحية قراءة بس (السياسة اللي عملناها)
      const { data, error } = await supabase.from(table).select('*')
      if (cancelled) return

      if (error) {
        setState({ data: [], loading: false, error: error.message })
        return
      }

      const rows = ((data ?? []) as unknown as T[]).sort((a, b) => orderOf(a) - orderOf(b))
      cache.set(table, rows)
      setState({ data: rows, loading: false, error: null })
    }

    load()

    // cleanup: بيتنفذ لما الـ Component يتمسح
    return () => {
      cancelled = true
    }
  }, [table])

  return state
}