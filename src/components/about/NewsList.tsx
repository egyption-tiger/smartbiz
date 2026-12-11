import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import DataBoundary from '../common/DataBoundary'
import { useTable } from '../../hooks/useTable'
import { imageUrl } from '../../lib/storage'
import { formatDate } from '../../lib/format'
import type { Post } from '../../types/content'

export default function NewsList() {
  const { data, loading, error } = useTable<Post>('posts')

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <DataBoundary loading={loading} error={error}>
          {/* هنا بنعرض كل المقالات (في الرئيسية كنا بنعرض 3 بس بـ slice) */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((post) => (
              <article key={post.id} className="overflow-hidden rounded-lg bg-white shadow-md">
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
                  <h3 className="mt-2 line-clamp-2 font-heading text-xl font-bold text-dark">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-500">{post.excerpt}</p>
                  <p className="mt-2 text-xs text-gray-500">By {post.author}</p>
                  <Link
                    to="/news-details"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase text-dark hover:text-brand"
                  >
                    Read more <FiArrowRight size={12} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </DataBoundary>
      </div>
    </section>
  )
}