import { getAdminRoster, getCatalog } from "@/lib/demo-data"
import { FacultyHeading } from "@/components/dashboard/faculty-heading"
import { CampaignOverview } from "@/components/dashboard/campaign-stats"
import { CampaignCharts } from "@/components/dashboard/campaign-charts"
import { RankingReport } from "./ranking-report"

export const metadata = { title: "Thống kê" }

export default async function StatisticsPage() {
  const roster = await getAdminRoster()
  const { items } = await getCatalog()
  return (
    <div className="space-y-5 sm:space-y-6">
      <FacultyHeading>Thống kê chiến dịch</FacultyHeading>
      <CampaignOverview roster={roster} activities={items.length} />
      <CampaignCharts roster={roster} />
      <RankingReport roster={roster} />
    </div>
  )
}
