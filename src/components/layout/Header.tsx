import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SearchModal from './SearchModal'
// أيقونات من مجموعة Feather جوه react-icons
import {
  FiArrowRight,
  FiMenu,
  FiMinus,
  FiPhoneCall,
  FiPlus,
  FiSearch,
  FiX,
} from 'react-icons/fi'
import Logo from '../common/Logo'
import { navItems } from '../../data/navigation'
import type { NavItem } from '../../types'

// دالة بترجّع كلاسات Tailwind لعنوان المنيو في الديسكتوب
// active = true معناها الصفحة الحالية، فيتلوّن بالوردي
const desktopLabelClass = (active: boolean) =>
  `flex items-center gap-1 text-sm font-semibold uppercase tracking-wide transition-colors hover:text-brand ${
    active ? 'text-brand' : ''
  }`

export default function Header() {
  // pathname: مسار الصفحة الحالية، زي "/" أو "/about"
  const { pathname } = useLocation()
  // الرئيسية ليها شكل هيدر مختلف عن باقي الصفحات
  const isHome = pathname === '/'

  // scrolled: هل المستخدم نزل بالسكرول؟ (عشان نظهر الظل)
  const [scrolled, setScrolled] = useState(false)
  // mobileOpen: هل منيو الموبايل مفتوح؟
  const [mobileOpen, setMobileOpen] = useState(false)
  // searchOpen: هل نافذة البحث مفتوحة؟
const [searchOpen, setSearchOpen] = useState(false)
  // openSubmenu: اسم القايمة الفرعية المفتوحة في الموبايل (أو null لو مفيش)
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)

  // بنراقب السكرول مرة واحدة وقت ظهور الـ Component
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll() // نحسب الحالة فوراً (لو الصفحة اتعملها refresh وهي نازلة)
    // passive: بنقول للمتصفح إننا مش هنمنع السكرول، فالأداء يبقى أحسن
    window.addEventListener('scroll', onScroll, { passive: true })
    // cleanup: بنشيل المراقب لما الـ Component يتمسح، عشان مايبقاش فيه تسريب ذاكرة
    return () => window.removeEventListener('scroll', onScroll)
  }, []) // [] يعني: نفّذ مرة واحدة بس

  // العنصر نشط لو المسار بتاعه هو الحالي، أو لو أحد أبنائه هو الحالي
  // ?? false: لو مفيش children نرجّع false بدل undefined
  const isActive = (item: NavItem) =>
    item.path === pathname ||
    (item.children?.some((child) => child.path === pathname) ?? false)

  // يقفل منيو الموبايل (بنناديها لما المستخدم يدوس على رابط)
  const closeMobile = () => {
    setMobileOpen(false)
    setOpenSubmenu(null)
  }

  // لو القايمة مفتوحة نقفلها، لو غيرها مفتوحة نفتح اللي دوسنا عليها
  const toggleSubmenu = (label: string) =>
    setOpenSubmenu((prev) => (prev === label ? null : label))

  return (
    // fixed + inset-x-0 + top-0: الهيدر ثابت فوق وعرضه كامل
    // z-50: يفضل فوق باقي العناصر
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isHome ? 'bg-dark text-white' : 'px-4'
      } ${isHome && scrolled ? 'shadow-lg shadow-black/40' : ''}`}
    >
      {/* الشريط الداخلي: في الرئيسية سادة، وفي باقي الصفحات كبسولة بيضا */}
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 transition-all duration-300 ${
          isHome
            ? 'px-4 py-3'
            : 'mt-4 rounded-full bg-white px-6 py-3 text-dark'
        } ${!isHome && scrolled ? 'shadow-xl' : ''}`}
      >
        <Logo light={isHome} />

        {/* منيو الديسكتوب: hidden في الموبايل، و lg:flex يظهره من 1024px وطالع */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              // group: بيخلّي أبناءه يتفاعلوا مع hover العنصر ده (group-hover)
              // relative: عشان القايمة المنسدلة تتموضع بالنسبة له
              <li key={item.label} className="group relative py-3">
                {/* path === '#' يعني مفيش صفحة (زي Pages)، فنعرضه نص عادي مش رابط */}
                {item.path === '#' ? (
                  <span className={`cursor-pointer ${desktopLabelClass(isActive(item))}`}>
                    {item.label}
                    <FiPlus size={12} />
                  </span>
                ) : (
                  <Link to={item.path} className={desktopLabelClass(isActive(item))}>
                    {item.label}
                    {/* علامة + بتظهر بس لو العنصر عنده قايمة فرعية */}
                    {item.children && <FiPlus size={12} />}
                  </Link>
                )}

                {/* القايمة المنسدلة: مخفية، وبتظهر لما نعمل hover أو focus (بالكيبورد) */}
                {item.children && (
                  <ul className="invisible absolute left-0 top-full min-w-48 translate-y-2 rounded-md bg-white py-2 text-dark opacity-0 shadow-xl transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          to={child.path}
                          className="block px-5 py-2 text-sm font-medium transition-colors hover:bg-gray-100 hover:text-brand"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* الجزء اليمين: بحث + تليفون + زرار + همبرجر */}
        <div className="flex items-center gap-4">
          {/* زرار البحث شكل بس دلوقتي، من غير وظيفة */}
       <button
  type="button"
  onClick={() => setSearchOpen(true)}
  aria-label="Search"
  className="transition-colors hover:text-brand"
>
  <FiSearch size={18} />
</button>
          {/* رقم التليفون: بيظهر من 1280px وطالع (xl) عشان المساحة */}
          <a href="tel:+20256256025" className="hidden items-center gap-2 xl:flex">
            <FiPhoneCall size={22} />
            <span className="leading-tight">
              <span className="block text-xs opacity-70">Free Call</span>
              <span className="block text-sm font-bold">02 (256) 256 025</span>
            </span>
          </a>

          {/* زرار Free Quote: أبيض في الرئيسية ووردي في باقي الصفحات */}
          <Link
            to="/contact"
            className={`hidden items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase transition-colors sm:inline-flex ${
              isHome
                ? 'bg-white text-dark hover:bg-brand hover:text-white'
                : 'bg-brand text-white hover:bg-brand-dark'
            }`}
          >
            Free Quote
            <FiArrowRight size={14} />
          </Link>

          {/* زرار الهمبرجر: بيظهر في الموبايل بس (lg:hidden) */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="lg:hidden"
          >
            {/* لو المنيو مفتوح نعرض X، لو مقفول نعرض الهمبرجر */}
            {mobileOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* منيو الموبايل: بيتعرض بس لو mobileOpen = true */}
      {mobileOpen && (
        <div
          className={`mx-auto max-w-[1200px] bg-dark px-6 pb-4 text-white lg:hidden ${
            isHome ? '' : 'mt-2 rounded-2xl'
          }`}
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.label} className="border-b border-white/10 last:border-0">
                <div className="flex items-center justify-between">
                  {item.path === '#' ? (
                    // عنصر من غير صفحة: الضغط عليه بيفتح/يقفل القايمة الفرعية بس
                    <button
                      type="button"
                      onClick={() => toggleSubmenu(item.label)}
                      className="flex-1 py-3 text-left font-semibold uppercase"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={closeMobile}
                      className={`flex-1 py-3 font-semibold uppercase ${
                        isActive(item) ? 'text-brand' : ''
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* زرار +/−: بيظهر بس لو العنصر عنده قايمة فرعية */}
                  {item.children && (
                    <button
                      type="button"
                      onClick={() => toggleSubmenu(item.label)}
                      aria-label={`Toggle ${item.label} submenu`}
                      className="p-3"
                    >
                      {openSubmenu === item.label ? <FiMinus /> : <FiPlus />}
                    </button>
                  )}
                </div>

                {/* القايمة الفرعية: بتظهر لو هي اللي مفتوحة دلوقتي */}
                {item.children && openSubmenu === item.label && (
                  <ul className="pb-3 pl-4">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          to={child.path}
                          onClick={closeMobile}
                          className="block py-2 text-sm text-white/80 hover:text-brand"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* زرار Free Quote في الموبايل الصغير (لأنه مخفي من الشريط فوق) */}
          <Link
            to="/contact"
            onClick={closeMobile}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold uppercase text-white sm:hidden"
          >
            Free Quote
            <FiArrowRight size={14} />
          </Link>
        </div>
      )}
            {/* نافذة البحث: بتتعمل بس لما تفتح، فالـ Hooks جواها (جلب الداتا) مابتشتغلش قبل كده */}
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </header>
  )
}