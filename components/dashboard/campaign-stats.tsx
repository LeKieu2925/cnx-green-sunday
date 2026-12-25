import type { Student } from "@/lib/students"
import { CampaignStats } from "./stats-section"

export function CampaignOverview({ roster, activities }: { roster: Student[]; activities: number }) {
  return (
    <CampaignStats
      total={roster.length}
      points={roster.reduce((sum, item) => sum + item.points, 0)}
      activities={activities}
      attendance={roster.reduce((sum, item) => sum + item.activities, 0)}
    />
  )
}
