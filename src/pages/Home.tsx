import Hero from '../components/home/Hero'
import AboutSection from '../components/home/AboutSection'
import ServicesGrid from '../components/home/ServicesGrid'
import ProjectsGallery from '../components/home/ProjectsGallery'
import WorkingProcess from '../components/home/WorkingProcess'
import Testimonials from '../components/home/Testimonials'
import BlogPreview from '../components/home/BlogPreview'
import BrandsStrip from '../components/home/BrandsStrip'

// الصفحة الرئيسية = تجميع الأقسام بالترتيب، وكل قسم Component مستقل
export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesGrid />
      <ProjectsGallery />
      <WorkingProcess />
      <Testimonials />
      <BlogPreview />
      <BrandsStrip />
    </>
  )
}