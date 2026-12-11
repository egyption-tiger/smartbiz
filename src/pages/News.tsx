import PageBanner from '../components/common/PageBanner'
import NewsList from '../components/about/NewsList'
import BrandsStrip from '../components/home/BrandsStrip'

// صفحة الأخبار: بانر + قائمة كل المقالات + شريط الشركات
export default function News() {
  return (
    <>
      <PageBanner title="Latest News" crumb="News" />
      <NewsList />
      <BrandsStrip />
    </>
  )
}