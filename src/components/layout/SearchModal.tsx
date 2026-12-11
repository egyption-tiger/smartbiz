import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiX } from 'react-icons/fi'
import { useTable } from '../../hooks/useTable'
import type { Post, Project, Service } from '../../types/content'

// شكل أي نتيجة بحث: عنوان + نوعها + الرابط اللي هتودّي له
interface SearchItem {
  title: string
  type: string
  path: string
}

// صفحات الموقع (ثابتة)
const pages: SearchItem[] = [
  { title: 'Home', type: 'Page', path: '/' },
  { title: 'About Us', type: 'Page', path: '/about' },
  { title: 'Our Team', type: 'Page', path: '/team' },
  { title: 'Projects', type: 'Page', path: '/projects' },
  { title: 'Services', type: 'Page', path: '/services' },
  { title: 'News', type: 'Page', path: '/news' },
  { title: 'Contact Us', type: 'Page', path: '/contact' },
]

interface SearchModalProps {
  onClose: () => void
}

export default function SearchModal({ onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  // الداتا من Supabase (الـ cache بيخلّيها فورية لو اتحمّلت قبل كده)
  const services = useTable<Service>('services').data
  const projects = useTable<Project>('projects').data
  const posts = useTable<Post>('posts').data

  // أول ما النافذة تفتح نحط المؤشر في خانة البحث، ونقفلها بزرار Esc
  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    // cleanup: نشيل المراقب لما النافذة تتقفل
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // بنجمع كل حاجة في قائمة واحدة، وبنعيد الحساب بس لما الداتا تتغير
  const allItems = useMemo<SearchItem[]>(
    () => [
      ...pages,
      ...services.map((s) => ({ title: s.title, type: 'Service', path: '/services' })),
      ...projects.map((p) => ({ title: p.title, type: 'Project', path: '/projects' })),
      ...posts.map((p) => ({ title: p.title, type: 'News', path: '/news' })),
    ],
    [services, projects, posts],
  )

  // الفلترة: العنوان لازم يحتوي النص المكتوب (من غير حساسية لحروف كبيرة/صغيرة)
  const q = query.trim().toLowerCase()
  const results = q
    ? allItems.filter((item) => item.title.toLowerCase().includes(q)).slice(0, 8)
    : []

  return (
    // الخلفية السودا: الضغط عليها بيقفل النافذة
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-dark/80 px-4 pt-28 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* stopPropagation: الضغط جوه الصندوق نفسه ماله قفل */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="w-full max-w-xl rounded-2xl bg-white p-5 text-dark shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
          <FiSearch className="shrink-0 text-brand" size={20} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, services, projects, news..."
            aria-label="Search the website"
            className="w-full bg-transparent text-base focus:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="hover:text-brand">
            <FiX size={22} />
          </button>
        </div>

        {/* النتايج */}
        <ul className="mt-3 max-h-80 overflow-y-auto">
          {results.map((item, i) => (
            <li key={`${item.type}-${item.title}-${i}`}>
              <Link
                to={item.path}
                onClick={onClose} // نقفل النافذة بعد الانتقال
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 hover:bg-gray-100"
              >
                <span className="line-clamp-1 font-medium">{item.title}</span>
                <span className="shrink-0 rounded-full bg-brand/10 px-3 py-1 text-[10px] font-bold uppercase text-brand">
                  {item.type}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* رسالة لو كتب حاجة ومفيش نتايج، أو لو لسه ماكتبش */}
        {q && results.length === 0 && (
          <p className="py-6 text-center text-sm text-gray-500">No results for “{query}”</p>
        )}
        {!q && <p className="py-6 text-center text-sm text-gray-400">Type to start searching</p>}
      </div>
    </div>
  )
}