import { Link, useParams } from 'react-router-dom'
import { FiCalendar, FiUser } from 'react-icons/fi'
import PageBanner from '../components/common/PageBanner'
import DataBoundary from '../components/common/DataBoundary'
import { useTable } from '../hooks/useTable'
import { imageUrl } from '../lib/storage'
import { formatDate } from '../lib/format'
import type { Post } from '../types/content'

// فقرات ثابتة تحت الملخص، لأن الجدول مفيهوش عمود للنص الكامل
const body = [
  'Every successful company starts with a clear plan. Our advisers look at your market, your team and your goals, and then build a path that is simple to follow and easy to measure.',
  'Small, steady improvements add up. Review your numbers every month, talk to your customers often, and adjust early instead of waiting for a big problem to show up.',
  'If you want to discuss how these ideas apply to your business, our team is ready to help you take the next step.',
]

export default function NewsDetails() {
  // useParams بيقرا الجزء المتغير من الرابط: /news/3 يبقى id = "3"
  const { id } = useParams()
  const { data, loading, error } = useTable<Post>('posts')

  // لو فيه id ندوّر على المقال بيه (Number لأن الرابط نص)، ولو مفيش (صفحة /news-details) نعرض أول مقال
  const post = id ? data.find((p) => p.id === Number(id)) : data[0]

  // مقالات تانية للشريط الجانبي (بدون المقال الحالي)، وتصنيفات من غير تكرار
  const recent = data.filter((p) => p.id !== post?.id).slice(0, 3)
  const categories = [...new Set(data.map((p) => p.category).filter((c): c is string => Boolean(c)))]

  return (
    <>
      <PageBanner title="News Details" crumb="News" />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4">
          <DataBoundary loading={loading} error={error}>
            {/* لو التحميل خلص ومفيش مقال بالـ id ده، نعرض رسالة وزرار رجوع */}
            {!post ? (
              <div className="py-10 text-center">
                <p className="text-gray-500">This article was not found.</p>
                <Link to="/news" className="mt-4 inline-block font-bold text-brand">
                  Back to news
                </Link>
              </div>
            ) : (
              <div className="grid gap-10 lg:grid-cols-3">
                {/* المقال: ياخد عمودين من التلاتة */}
                <article className="lg:col-span-2">
                  <img
                    src={imageUrl(post.image_url)}
                    alt={post.title}
                    className="aspect-[16/9] w-full rounded-xl object-cover"
                  />

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase text-gray-500">
                    <span className="rounded-full bg-brand px-3 py-1 text-white">{post.category}</span>
                    <span className="flex items-center gap-2">
                      <FiCalendar className="text-brand" /> {formatDate(post.published_at)}
                    </span>
                    <span className="flex items-center gap-2">
                      <FiUser className="text-brand" /> {post.author}
                    </span>
                  </div>

                  <h1 className="mt-4 font-heading text-3xl font-bold text-dark sm:text-4xl">{post.title}</h1>
                  <p className="mt-5 text-lg font-medium text-gray-700">{post.excerpt}</p>
                  {body.map((paragraph) => (
                    <p key={paragraph} className="mt-4 leading-relaxed text-gray-500">
                      {paragraph}
                    </p>
                  ))}
                </article>

                {/* الشريط الجانبي */}
                <aside className="space-y-8">
                  <div className="rounded-xl bg-gray-50 p-6">
                    <h3 className="font-heading text-xl font-bold text-dark">Recent Posts</h3>
                    <ul className="mt-4 space-y-4">
                      {recent.map((item) => (
                        <li key={item.id}>
                          <Link to={`/news/${item.id}`} className="flex gap-3 hover:text-brand">
                            <img
                              src={imageUrl(item.image_url)}
                              alt=""
                              loading="lazy"
                              className="h-16 w-16 shrink-0 rounded-lg object-cover"
                            />
                            <span>
                              <span className="line-clamp-2 text-sm font-semibold text-dark">{item.title}</span>
                              <span className="text-xs text-gray-500">{formatDate(item.published_at)}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-6">
                    <h3 className="font-heading text-xl font-bold text-dark">Categories</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <li key={category} className="rounded-full bg-white px-4 py-1 text-xs font-semibold text-dark">
                          {category}
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </div>
            )}
          </DataBoundary>
        </div>
      </section>
    </>
  )
}