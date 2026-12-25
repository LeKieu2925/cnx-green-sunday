import { getAdminRoster, getCatalog } from "@/lib/demo-data"
import { FacultyHeading } from "@/components/dashboard/faculty-heading"
import Link from "next/link"
import { ScanLine } from "lucide-react"
import { CampaignOverview } from "@/components/dashboard/campaign-stats"
import { CampaignCharts } from "@/components/dashboard/campaign-charts"
import { Button } from "@/components/ui/button"
import { CreateActivity, RecentActivityPanels } from "./activities"

export const metadata = { title: "Quản trị" }

export default async function AdminDashboard() {
  const roster = await getAdminRoster()
  const { items } = await getCatalog()
  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FacultyHeading>Tổng quan chiến dịch</FacultyHeading>
        <div className="flex flex-wrap gap-2.5">
          <Button asChild variant="outline" className="h-11 bg-white font-bold">
            <Link href="/qr-checkin"><ScanLine />Quét QR</Link>
          </Button>
          <CreateActivity />
        </div>
      </div>
      <CampaignOverview roster={roster} activities={items.length} />
      <CampaignCharts roster={roster} />
      <RecentActivityPanels roster={roster} items={items} />
    </div>
  )
}
