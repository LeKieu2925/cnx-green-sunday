"use client"

import { useDemoList } from "@/hooks/use-demo-list"
import { students } from "@/lib/students"
import type { Activity } from "@/lib/activities"
import { CampaignStats } from "./stats-section"

const samplePoints = students.reduce((sum, item) => sum + item.points, 0)

export function CampaignOverview() {
  const [roster] = useDemoList("students", students)
  const [extra] = useDemoList<Activity>("activities", [])
  const points = roster.reduce((sum, item) => sum + item.points, 0)
  return (
    <CampaignStats
      total={1284 + roster.length - students.length}
      points={48610 + points - samplePoints}
      activities={36 + extra.length}
    />
  )
}
