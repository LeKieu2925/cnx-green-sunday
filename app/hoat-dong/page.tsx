import { getCatalog } from "@/lib/demo-data"
import { ActivitiesSection } from "@/components/dashboard/activities-section"

export const metadata = { title: "Hoạt động" }

export default async function ActivitiesPage({ searchParams }: { searchParams: Promise<{ loc?: string }> }) {
  const data = await getCatalog()
  const { loc } = await searchParams
  const allowed = ["upcoming", "completed", "environment", "volunteer"]
  if (data.role === "student") allowed.push("registered", "saved")
  const filter = loc && allowed.includes(loc) ? loc : "all"
  return <ActivitiesSection {...data} catalog initialFilter={filter} />
}
