import { HeroBanner } from "@/components/dashboard/hero-banner"
import { PersonalStats } from "@/components/dashboard/stats-section"
import { ActivitiesSection } from "@/components/dashboard/activities-section"

export default function DashboardPage() {
  return (
    <>
      <HeroBanner />
      <PersonalStats />
      <ActivitiesSection />
    </>
  )
}
