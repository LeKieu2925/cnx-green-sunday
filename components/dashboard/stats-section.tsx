import { CalendarCheck, Clock3, Leaf, QrCode, Trophy, Users, type LucideIcon } from "lucide-react"

const tones = {
  green: "bg-[#ddf7e9] text-[#0c9759]",
  blue: "bg-[#e5efff] text-[#367fe6]",
  orange: "bg-[#fff1d7] text-[#df8709]",
  purple: "bg-[#f1e9ff] text-[#8653dc]",
}

type Metric = {
  label: string
  value: string
  icon: LucideIcon
  tone: keyof typeof tones
}

export function Metrics({ items, label }: { items: Metric[]; label: string }) {
  return (
    <dl aria-label={label} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {items.map(({ label, value, icon: Icon, tone }) => (
        <div key={label} className="panel grid grid-cols-[auto_1fr] items-center gap-x-2.5 gap-y-1 rounded-2xl px-3 py-4 max-[375px]:gap-x-1.5 max-[375px]:px-2 sm:gap-x-4 sm:p-5 lg:gap-x-2.5 lg:px-3.5 lg:py-[22px] xl:gap-x-4 xl:px-6">
          <dt className="contents">
            <span className={`grid size-8 place-items-center rounded-xl max-[375px]:size-7 sm:row-span-2 sm:size-[50px] sm:rounded-2xl lg:max-xl:size-11 ${tones[tone]}`}>
              <Icon className="size-[18px] sm:size-[25px]" aria-hidden="true" strokeWidth={2.1} />
            </span>
            <span className="text-xs font-semibold text-muted-foreground sm:text-sm">{label}</span>
          </dt>
          <dd className="col-span-2 flex flex-wrap items-center gap-x-2 text-[23px] leading-tight font-extrabold tracking-tight max-[375px]:gap-x-1 max-[375px]:text-xl sm:col-span-1 sm:text-[28px] lg:max-xl:text-[25px] xl:gap-x-3">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function PersonalStats({ points, activities, rank }: { points: number; activities: number; rank: number }) {
  return (
    <div className="mt-5 sm:mt-6">
      <Metrics label="Thống kê của tôi" items={[
        { label: "Điểm xanh", value: points.toLocaleString("vi-VN"), icon: Leaf, tone: "green" },
        { label: "Đã tham gia", value: String(activities), icon: CalendarCheck, tone: "blue" },
        { label: "Xếp hạng", value: "#" + rank, icon: Trophy, tone: "orange" },
        { label: "Giờ tình nguyện", value: "16,5", icon: Clock3, tone: "purple" },
      ]} />
    </div>
  )
}

export function CampaignStats({ total, points, activities, attendance }: {
  total: number; points: number; activities: number; attendance: number
}) {
  return (
    <Metrics label="Chỉ số chiến dịch" items={[
      { label: "Tổng sinh viên", value: total.toLocaleString("vi-VN"), icon: Users, tone: "green" },
      { label: "Tổng hoạt động", value: String(activities), icon: CalendarCheck, tone: "blue" },
      { label: "Lượt check-in", value: attendance.toLocaleString("vi-VN"), icon: QrCode, tone: "purple" },
      { label: "Tổng điểm xanh", value: points.toLocaleString("vi-VN"), icon: Leaf, tone: "orange" },
    ]} />
  )
}
