import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import DataBoundary from '../common/DataBoundary'
import Reveal from '../common/Reveal'
import SectionTitle from '../common/SectionTitle'
import { useTable } from '../../hooks/useTable'
import { imageUrl } from '../../lib/storage'
import { formatDate } from '../../lib/format'
import type { Post } from '../../types/content'

export default function BlogPreview() {
  const { data, loading, error } = useTable<Post>('posts')

  return (
    <section className="overflow-hidden bg-gray-50 py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionTitle subtitle="Latest news" title="Our Latest Blog Posts" />

        <DataBoundary loading={loading} error={error}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* slice(0, 3): بنعرض أول 3 مقالات بس في الرئيسية */}
            {data.slice(0, 3).map((post, index) => (
              <Reveal key={post.id} delay={index * 120} className="h-full">
                <article className="h-full overflow-hidden rounded-lg bg-white shadow-sm">
                  <img
                    src={imageUrl(post.image_url)}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-wide text-brand">
                      {post.category} · {formatDate(post.published_at)}
                    </p>
                    {/* line-clamp-2: العنوان يتقص بعد سطرين */}
                    <h3 className="mt-2 line-clamp-2 font-heading text-xl font-bold text-dark">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs text-gray-500">By {post.author}</p>
                    <Link
                   to={`/news/${post.id}`}
                      className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase text-dark hover:text-brand"
                    >
                      Read more <FiArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </DataBoundary>
      </div>
    </section>
  )
}