import PageBanner from '../components/common/PageBanner'
import ProjectsGallery from '../components/home/ProjectsGallery'
import Testimonials from '../components/home/Testimonials'

export default function Projects() {
  return (
    <>
      <PageBanner title="Our Projects" crumb="Projects" />
      <ProjectsGallery />
      <Testimonials />
    </>
  )
}