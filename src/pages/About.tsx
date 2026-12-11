import PageBanner from '../components/common/PageBanner'
import AboutSection from '../components/home/AboutSection'
import Stats from '../components/about/Stats'
import WorkingProcess from '../components/home/WorkingProcess'
import TeamGrid from '../components/about/TeamGrid'
import BrandsStrip from '../components/home/BrandsStrip'

export default function About() {
  return (
    <>
      <PageBanner title="About Us" />
      <AboutSection />
      <Stats />
      <WorkingProcess />
      <TeamGrid />
      <BrandsStrip />
    </>
  )
}