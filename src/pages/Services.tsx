import PageBanner from '../components/common/PageBanner'
import ServicesGrid from '../components/home/ServicesGrid'
import WorkingProcess from '../components/home/WorkingProcess'
import BrandsStrip from '../components/home/BrandsStrip'

// الصفحة كلها إعادة استخدام لأقسام الرئيسية، من غير كتابة كود جديد
export default function Services() {
  return (
    <>
      <PageBanner title="Our Services" crumb="Services" />
      <ServicesGrid />
      <WorkingProcess />
      <BrandsStrip />
    </>
  )
}