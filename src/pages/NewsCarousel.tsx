import { Link } from 'react-router-dom'
import PageBanner from '../components/common/PageBanner'
import DataBoundary from '../components/common/DataBoundary'
import Slider from '../components/common/Slider'
import { useTable } from '../hooks/useTable'
import { imageUrl } from '../lib/storage'
import { formatDate } from '../lib/format'
import type { Post } from '../types/content'

// نفس مقالات News بس جوه Slider (إعادة استخدام للـ Component اللي عملناه)
export default function NewsCarousel() {
  const { data, loading, error } = useTable<Post>('posts')

  return (
    <>
      <PageBanner title="News Carousel" crumb="News" />
      <section className="overflow-hidden bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4">
          <DataBoundary loading={loading} error={error}>
            <Slider maxPerView={3}>
              {data.map((post) => (
                <Link
                  key={post.id}
                  to={`/news/${post.id}`}
                  className="block h-full overflow-hidden rounded-lg bg-white shadow-md"
                >
                  <img
                    src={imageUrl(post.image_url)}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase text-brand">
                      {post.category} · {formatDate(post.published_at)}
                    </p>
                    <h3 className="mt-2 line-clamp-2 font-heading text-xl font-bold text-dark">{post.title}</h3>
                  </div>
                </Link>
              ))}
            </Slider>
          </DataBoundary>
        </div>
      </section>
    </>
  )
}