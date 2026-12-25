"use client"

import { useState } from "react"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const reports = [
  {
    label: "Check-in", title: "Lượt check-in trong tuần", unit: "lượt",
    data: [120, 180, 150, 220, 280, 350, 420].map((value, i) => ({ label: i === 6 ? "CN" : `T${i + 2}`, value })),
  },
  {
    label: "Hoạt động", title: "Hoạt động theo tháng", unit: "hoạt động",
    data: [4, 6, 8, 5, 10, 3].map((value, i) => ({ label: `Th. ${i + 1}`, value })),
  },
  {
    label: "Điểm xanh", title: "Điểm xanh theo tuần", unit: "điểm",
    data: [8500, 12000, 15500, 12610].map((value, i) => ({ label: `Tuần ${i + 1}`, value })),
  },
]

const faculties = [
  { name: "CNTT", value: 35, fill: "var(--chart-1)" },
  { name: "Kinh tế", value: 25, fill: "var(--chart-2)" },
  { name: "Ngoại ngữ", value: 20, fill: "var(--chart-3)" },
  { name: "Khác", value: 20, fill: "var(--chart-4)" },
]

const axis = { axisLine: false, tickLine: false, tick: { fontSize: 12, fill: "#667b71" } }
const tooltipStyle = { border: "1px solid var(--border)", borderRadius: 12, fontSize: 13, boxShadow: "0 4px 20px #0c392512" }

function TrendChart() {
  const [selected, setSelected] = useState(0)
  const report = reports[selected]
  const total = report.data.reduce((sum, row) => sum + row.value, 0)
  const axes = (
    <>
      <CartesianGrid vertical={false} strokeDasharray="4 4" stroke="#dce9e1" />
      <XAxis dataKey="label" {...axis} tickMargin={9} />
      <YAxis {...axis} width={selected === 2 ? 56 : 42} tickMargin={5} allowDecimals={false} />
      <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "#acd5c1", fill: "#eaf8f1" }} />
    </>
  )
  return (
    <section className="panel p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div aria-live="polite">
          <h2 className="panel-title">{report.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{total.toLocaleString("vi-VN")} {report.unit}</p>
        </div>
        <div className="flex rounded-xl bg-muted p-1" role="group" aria-label="Chọn chỉ số">
          {reports.map(({ label }, index) => (
            <button
              className="rounded-lg px-2 py-2 text-xs font-bold text-muted-foreground hover:text-primary aria-pressed:bg-white aria-pressed:text-primary aria-pressed:shadow-xs sm:px-3"
              key={label} aria-pressed={index === selected} onClick={() => setSelected(index)}
            >{label}</button>
          ))}
        </div>
      </div>
      <div className="h-[218px] w-full" key={selected}>
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 360, height: 218 }}>
          {selected === 1 ? (
            <BarChart data={report.data} margin={{ top: 8, right: 12 }}>
              {axes}
              <Bar name={report.label} dataKey="value" fill="var(--chart-1)" radius={[7, 7, 0, 0]} maxBarSize={46} isAnimationActive={false} />
            </BarChart>
          ) : (
            <AreaChart data={report.data} margin={{ top: 8, right: 20 }}>
              <defs>
                <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#24c78a" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#24c78a" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              {axes}
              <Area name={report.label} type="monotone" dataKey="value" stroke="var(--chart-1)" strokeWidth={3} fill="url(#trend-fill)"
                dot={{ strokeWidth: 2, fill: "white", r: 4 }} activeDot={{ r: 6 }} isAnimationActive={false} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      <ul className="sr-only">{report.data.map(item => <li key={item.label}>{item.label} {item.value} {report.unit}</li>)}</ul>
    </section>
  )
}

function ParticipationChart() {
  return (
    <section className="panel flex flex-col p-4 sm:p-6">
      <h2 className="panel-title">Tỷ lệ tham gia theo khoa</h2>
      <div className="flex flex-1 flex-col items-center justify-evenly gap-4 py-3 sm:flex-row lg:flex-col xl:flex-row">
        <div className="relative grid size-44 shrink-0 place-items-center">
          <PieChart width={176} height={176}>
            <Pie data={faculties} dataKey="value" innerRadius={61} outerRadius={86} paddingAngle={2} cornerRadius={5}
              startAngle={90} endAngle={-270} stroke="none" isAnimationActive={false} />
            <Tooltip contentStyle={tooltipStyle} formatter={value => `${value}%`} />
          </PieChart>
          <span className="pointer-events-none absolute text-xl font-extrabold">100%</span>
        </div>
        <ul className="grid w-full max-w-[300px] grid-cols-2 gap-x-4 gap-y-3 text-[13px] sm:max-w-[210px] sm:grid-cols-1 lg:max-w-full lg:grid-cols-2 xl:max-w-[180px] xl:grid-cols-1">
          {faculties.map(item => (
            <li key={item.name} className="flex items-center gap-2">
              <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.fill }} />
              <span className="text-muted-foreground">{item.name}</span>
              <span className="ml-auto font-bold">{item.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CampaignCharts() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.52fr_1fr]">
      <TrendChart />
      <ParticipationChart />
    </div>
  )
}
