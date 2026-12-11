import { Link } from 'react-router-dom'

// بانر أعلى الصفحات الداخلية: عنوان الصفحة + مسار التنقل (breadcrumb)
interface PageBannerProps {
  title: string
  crumb?: string // اسم الصفحة في المسار، لو ما اتحددش بنستخدم العنوان نفسه
}

export default function PageBanner({ title, crumb = title }: PageBannerProps) {
  return (
    // pt-40: مسافة من فوق عشان الهيدر ثابت (fixed) وبيغطي أول الصفحة
    // overflow-hidden: يمنع التوهج الوردي من إنه يطلع بره البانر
    <section className="relative overflow-hidden bg-dark pb-20 pt-40 text-center">
      {/* توهج وردي في الخلفية بدل الصورة (ديكور بس، فمخفي عن قارئات الشاشة) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1200px] px-4">
        {/* كبسولة المسار: Home - اسم الصفحة */}
        <p className="inline-block rounded-full bg-white px-4 py-1 text-xs font-semibold uppercase text-dark">
          <Link to="/" className="hover:text-brand">
            Home
          </Link>{' '}
          - {crumb}
        </p>

        <h1 className="mt-5 font-heading text-4xl font-bold uppercase text-white sm:text-5xl">
          {title}
        </h1>
      </div>
    </section>
  )
}