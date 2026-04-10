import {
  DollarSign,
  MousePointerClick,
  Eye,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
} from "lucide-react"
import { cn, formatCurrency, formatNumber, formatPercent } from "@/lib/utils"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"

const kpis = [
  {
    label: "Gasto Total",
    value: 12847.53,
    format: "currency",
    change: +12.5,
    icon: DollarSign,
  },
  {
    label: "Impressoes",
    value: 1_284_753,
    format: "number",
    change: +8.3,
    icon: Eye,
  },
  {
    label: "Cliques",
    value: 34_521,
    format: "number",
    change: -2.1,
    icon: MousePointerClick,
  },
  {
    label: "CTR",
    value: 2.69,
    format: "percent",
    change: +0.4,
    icon: TrendingUp,
  },
  {
    label: "CPC Medio",
    value: 0.37,
    format: "currency",
    change: -5.2,
    icon: DollarSign,
  },
  {
    label: "Conversoes",
    value: 1_247,
    format: "number",
    change: +15.8,
    icon: ArrowUpRight,
  },
]

const spendData = [
  { date: "01/04", gasto: 1820, conversoes: 142 },
  { date: "02/04", gasto: 1950, conversoes: 158 },
  { date: "03/04", gasto: 1780, conversoes: 135 },
  { date: "04/04", gasto: 2100, conversoes: 187 },
  { date: "05/04", gasto: 1650, conversoes: 121 },
  { date: "06/04", gasto: 890, conversoes: 76 },
  { date: "07/04", gasto: 920, conversoes: 82 },
  { date: "08/04", gasto: 2050, conversoes: 175 },
  { date: "09/04", gasto: 2200, conversoes: 195 },
  { date: "10/04", gasto: 1980, conversoes: 168 },
]

const campaignPerformance = [
  { name: "Prospeccao", gasto: 4200, conversoes: 423 },
  { name: "Retargeting", gasto: 2800, conversoes: 312 },
  { name: "Lookalike", gasto: 3100, conversoes: 287 },
  { name: "Brand", gasto: 1500, conversoes: 145 },
  { name: "Remarketing", gasto: 1247, conversoes: 80 },
]

function formatKpi(value: number, format: string) {
  switch (format) {
    case "currency":
      return formatCurrency(value)
    case "percent":
      return formatPercent(value)
    default:
      return formatNumber(value)
  }
}

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Visao geral da performance das suas campanhas
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
          >
            <div className="mb-3 flex items-center justify-between">
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
              <span
                className={cn(
                  "flex items-center gap-0.5 text-xs font-medium",
                  kpi.change > 0 ? "text-success" : "text-danger"
                )}
              >
                {kpi.change > 0 ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {Math.abs(kpi.change)}%
              </span>
            </div>
            <div className="text-lg font-bold text-foreground">
              {formatKpi(kpi.value, kpi.format)}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {kpi.label}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Spend Over Time */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground">
            Gasto e Conversoes (10 dias)
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={spendData}>
              <defs>
                <linearGradient id="gastoGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f5c518" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#f5c518" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: "#a1a1aa" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#a1a1aa" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#18181b",
                  border: "1px solid #27272a",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="gasto"
                stroke="#f5c518"
                fill="url(#gastoGrad)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="conversoes"
                stroke="#22c55e"
                fill="transparent"
                strokeWidth={2}
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Campaign Performance */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground">
            Performance por Campanha
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={campaignPerformance} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#27272a"
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: "#a1a1aa" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 11, fill: "#a1a1aa" }}
                axisLine={false}
                tickLine={false}
                width={90}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#18181b",
                  border: "1px solid #27272a",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="gasto" fill="#f5c518" radius={[0, 4, 4, 0]} />
              <Bar dataKey="conversoes" fill="#22c55e" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="mb-4 text-sm font-semibold text-foreground">
          Atividade Recente
        </h3>
        <div className="space-y-3">
          {[
            {
              action: "Campanha 'Prospeccao Q2' ativada",
              time: "Hoje, 14:32",
              type: "success",
            },
            {
              action: "Budget ajustado: Retargeting R$150 → R$200/dia",
              time: "Hoje, 11:15",
              type: "info",
            },
            {
              action: "Alerta: CPC acima do limite em 'Lookalike'",
              time: "Ontem, 18:45",
              type: "warning",
            },
            {
              action: "3 novos criativos adicionados a 'Brand Awareness'",
              time: "Ontem, 10:20",
              type: "info",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-muted/50"
            >
              <div
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full",
                  item.type === "success" && "bg-success",
                  item.type === "warning" && "bg-warning",
                  item.type === "info" && "bg-primary"
                )}
              />
              <span className="flex-1 text-sm text-foreground">
                {item.action}
              </span>
              <span className="text-xs text-muted-foreground">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
