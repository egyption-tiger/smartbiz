import { FaFacebookF, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import DataBoundary from '../common/DataBoundary'
import Reveal from '../common/Reveal'
import SectionTitle from '../common/SectionTitle'
import { useTable } from '../../hooks/useTable'
import { imageUrl } from '../../lib/storage'
import type { TeamMember } from '../../types/content'

// أيقونات السوشيال اللي بتظهر عند الـ hover (ثابتة لكل الأعضاء)
const socials = [
  { label: 'Facebook', icon: FaFacebookF },
  { label: 'Twitter', icon: FaTwitter },
  { label: 'LinkedIn', icon: FaLinkedinIn },
]

export default function TeamGrid() {
  const { data, loading, error } = useTable<TeamMember>('team_members')

  return (
    <section className="overflow-hidden bg-gray-50 py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionTitle
          subtitle="Our team"
          title="Meet Our Expert Consultants"
          description="Experienced people who care about your success."
        />

        <DataBoundary loading={loading} error={error}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((member, index) => (
              <Reveal key={member.id} delay={(index % 3) * 120} className="h-full">
                {/* group: لما نعمل hover على الكارت تظهر أيقونات السوشيال (group-hover) */}
                <article className="group h-full overflow-hidden rounded-xl bg-white shadow-sm">
                  <div className="relative overflow-hidden">
                    <img
                      src={imageUrl(member.image_url)}
                      alt={member.name}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                    {/* الأيقونات مخفية وبتطلع من تحت عند الـ hover */}
                    <ul className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center gap-3 bg-dark/70 py-3 transition-transform duration-300 group-hover:translate-y-0">
                      {socials.map((social) => {
                        const Icon = social.icon
                        return (
                          <li key={social.label}>
                            <a href="#" aria-label={social.label} className="text-white hover:text-brand">
                              <Icon size={14} />
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-heading text-xl font-bold text-dark">{member.name}</h3>
                    <p className="text-xs font-semibold uppercase text-brand">{member.role}</p>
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