import { ActivitiesSection } from "@/components/dashboard/activities-section"

export const metadata = { title: "Hoạt động" }

export default async function ActivitiesPage({ searchParams }: { searchParams: Promise<{ loc?: string }> }) {
  const { loc } = await searchParams
  const filter = loc === "registered" ? loc : "all"
  return <ActivitiesSection key={filter} catalog initialFilter={filter} />
}
