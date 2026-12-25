import { getCatalog, getPersonalStats } from "@/lib/demo-data"
import { HeroBanner } from "@/components/dashboard/hero-banner"
import { PersonalStats } from "@/components/dashboard/stats-section"
import { ActivitiesSection } from "@/components/dashboard/activities-section"

export default async function DashboardPage() {
  const stats = await getPersonalStats()
  const catalog = await getCatalog()
  return (
    <>
      <HeroBanner />
      <PersonalStats {...stats} />
      <ActivitiesSection {...catalog} />
    </>
  )
}
