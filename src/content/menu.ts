import { sectors, services } from './firm'
import { practiceFor } from './practice'

/** The main menu, with the drop-down contents for each item. Built on the server and passed to the header. */
export type MenuLink = { label: string; href: string; note?: string }
export type MenuItem = { label: string; href: string; intro?: string; columns?: { title?: string; href?: string; links: MenuLink[] }[] }

export function mainMenu(): MenuItem[] {
  return [
    {
      label: 'About',
      href: '/about',
      intro: 'An African challenger firm offering audit, tax, advisory and consulting, and an independent member of Praxity Global Alliance.',
      columns: [
        {
          title: 'The firm',
          links: [
            { label: 'Our story', href: '/about#story' },
            { label: 'Vision, mission & values', href: '/about#values' },
            { label: 'How we are organised', href: '/about#organised' },
            { label: 'Quality & independence', href: '/about#quality' },
          ],
        },
        {
          title: 'Global reach',
          links: [
            { label: 'Praxity Global Alliance', href: '/about/praxity', note: 'Member firms in 110+ countries' },
            { label: 'Partnerships & memberships', href: '/about#memberships' },
            { label: 'Our offices', href: '/#contact', note: 'Nairobi and Kampala' },
          ],
        },
      ],
    },
    {
      label: 'Services',
      href: '/#services',
      columns: services.map((s) => ({
        title: s.title,
        href: `/services/${s.slug}`,
        links: (practiceFor(s.slug)?.subs ?? []).map((x) => ({ label: x.title, href: `/services/${s.slug}/${x.slug}` })),
      })),
    },
    {
      label: 'Sectors',
      href: '/#sectors',
      intro: 'Every sector has its own regulators, reporting rules and risks. Our teams specialise so our advice reflects how your industry works.',
      columns: [{ links: sectors.map((s) => ({ label: s.title, href: `/sectors/${s.slug}`, note: s.summary })) }],
    },
    {
      label: 'People',
      href: '/people',
      intro: 'The Advisory Board, Partners and Senior Management team behind every engagement.',
      columns: [
        {
          links: [
            { label: 'Advisory Board', href: '/people/advisory-board', note: 'Business leaders who guide the firm' },
            { label: 'Partners', href: '/people/partners', note: 'Lead every client relationship' },
            { label: 'Senior Management', href: '/people/senior-management', note: 'Directors and managers by sector and service' },
          ],
        },
      ],
    },
    {
      label: 'Insights',
      href: '/insights',
      intro: 'Analysis of the developments that matter to our clients.',
      columns: [
        {
          links: [
            { label: 'Tax', href: '/insights?category=tax', note: 'Finance Acts, KRA and URA changes' },
            { label: 'Economic outlook', href: '/insights?category=economy', note: 'Growth, inflation, rates and the shilling' },
            { label: 'Sector updates', href: '/insights?category=sectors', note: 'New rules for your industry' },
            { label: 'All insights', href: '/insights' },
          ],
        },
      ],
    },
    { label: 'Trainings', href: '/trainings' },
    { label: 'Careers', href: '/careers' },
  ]
}
