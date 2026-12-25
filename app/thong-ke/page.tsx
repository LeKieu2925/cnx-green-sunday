import { CampaignOverview } from "@/components/dashboard/campaign-stats"
import { CampaignCharts } from "@/components/dashboard/campaign-charts"
import { RankingReport } from "./ranking-report"

export const metadata = { title: "Thống kê" }

export default function StatisticsPage() {
  return (
    <div className="space-y-5 sm:space-y-6">
      <h1 className="page-title">Thống kê chiến dịch</h1>
      <CampaignOverview />
      <CampaignCharts />
      <RankingReport />
    </div>
  )
}
