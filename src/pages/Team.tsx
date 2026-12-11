import PageBanner from '../components/common/PageBanner'
import TeamGrid from '../components/about/TeamGrid'
import Testimonials from '../components/home/Testimonials'

export default function Team() {
  return (
    <>
      <PageBanner title="Our Team" crumb="Team" />
      <TeamGrid />
      <Testimonials />
    </>
  )
}