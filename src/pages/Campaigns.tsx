import { useState } from "react"
import {
  ChevronRight,
  ChevronDown,
  Play,
  Pause,
  MoreHorizontal,
  Search,
  Filter,
} from "lucide-react"
import { cn, formatCurrency, formatNumber, formatPercent } from "@/lib/utils"

type CampaignStatus = "ACTIVE" | "PAUSED"

interface Ad {
  id: string
  name: string
  status: CampaignStatus
  spend: number
  impressions: number
  clicks: number
  ctr: number
  conversions: number
}

interface AdSet {
  id: string
  name: string
  status: CampaignStatus
  spend: number
  impressions: number
  clicks: number
  ctr: number
  conversions: number
  ads: Ad[]
}

interface Campaign {
  id: string
  name: string
  status: CampaignStatus
  objective: string
  spend: number
  impressions: number
  clicks: number
  ctr: number
  conversions: number
  adSets: AdSet[]
}

const mockCampaigns: Campaign[] = [
  {
    id: "c1",
    name: "Prospeccao Q2 - Lookalike",
    status: "ACTIVE",
    objective: "CONVERSIONS",
    spend: 4200.5,
    impressions: 524_000,
    clicks: 14_200,
    ctr: 2.71,
    conversions: 423,
    adSets: [
      {
        id: "as1",
        name: "Lookalike 1% - 25-45",
        status: "ACTIVE",
        spend: 2100.25,
        impressions: 262_000,
        clicks: 7_100,
        ctr: 2.71,
        conversions: 212,
        ads: [
          {
            id: "a1",
            name: "Criativo Video - Depoimento",
            status: "ACTIVE",
            spend: 1050.12,
            impressions: 131_000,
            clicks: 3_800,
            ctr: 2.9,
            conversions: 118,
          },
          {
            id: "a2",
            name: "Carrossel - Produtos",
            status: "ACTIVE",
            spend: 1050.13,
            impressions: 131_000,
            clicks: 3_300,
            ctr: 2.52,
            conversions: 94,
          },
        ],
      },
      {
        id: "as2",
        name: "Interesse - Empreendedores",
        status: "ACTIVE",
        spend: 2100.25,
        impressions: 262_000,
        clicks: 7_100,
        ctr: 2.71,
        conversions: 211,
        ads: [
          {
            id: "a3",
            name: "Imagem - Oferta Direta",
            status: "ACTIVE",
            spend: 2100.25,
            impressions: 262_000,
            clicks: 7_100,
            ctr: 2.71,
            conversions: 211,
          },
        ],
      },
    ],
  },
  {
    id: "c2",
    name: "Retargeting - Visitantes 30d",
    status: "ACTIVE",
    objective: "CONVERSIONS",
    spend: 2800.0,
    impressions: 312_000,
    clicks: 9_800,
    ctr: 3.14,
    conversions: 312,
    adSets: [
      {
        id: "as3",
        name: "Visitantes Site - 30d",
        status: "ACTIVE",
        spend: 2800.0,
        impressions: 312_000,
        clicks: 9_800,
        ctr: 3.14,
        conversions: 312,
        ads: [
          {
            id: "a4",
            name: "Dinamico - Catalogo",
            status: "ACTIVE",
            spend: 2800.0,
            impressions: 312_000,
            clicks: 9_800,
            ctr: 3.14,
            conversions: 312,
          },
        ],
      },
    ],
  },
  {
    id: "c3",
    name: "Brand Awareness - Video",
    status: "PAUSED",
    objective: "REACH",
    spend: 1500.0,
    impressions: 890_000,
    clicks: 4_200,
    ctr: 0.47,
    conversions: 45,
    adSets: [],
  },
  {
    id: "c4",
    name: "Remarketing - Carrinho Abandonado",
    status: "ACTIVE",
    objective: "CONVERSIONS",
    spend: 1247.53,
    impressions: 156_000,
    clicks: 6_321,
    ctr: 4.05,
    conversions: 467,
    adSets: [],
  },
]

function StatusBadge({ status }: { status: CampaignStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        status === "ACTIVE"
          ? "bg-success/10 text-success"
          : "bg-muted text-muted-foreground"
      )}
    >
      {status === "ACTIVE" ? (
        <Play className="h-3 w-3" />
      ) : (
        <Pause className="h-3 w-3" />
      )}
      {status === "ACTIVE" ? "Ativo" : "Pausado"}
    </span>
  )
}

function MetricCell({
  value,
  format,
}: {
  value: number
  format: "currency" | "number" | "percent"
}) {
  const formatted =
    format === "currency"
      ? formatCurrency(value)
      : format === "percent"
        ? formatPercent(value)
        : formatNumber(value)

  return (
    <td className="px-4 py-3 text-right text-sm tabular-nums text-foreground">
      {formatted}
    </td>
  )
}

export function Campaigns() {
  const [expandedCampaigns, setExpandedCampaigns] = useState<Set<string>>(
    new Set()
  )
  const [expandedAdSets, setExpandedAdSets] = useState<Set<string>>(new Set())
  const [search, setSearch] = useState("")

  function toggleCampaign(id: string) {
    setExpandedCampaigns((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleAdSet(id: string) {
    setExpandedAdSets((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const filtered = mockCampaigns.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Campanhas</h1>
        <p className="text-sm text-muted-foreground">
          Gerencie suas campanhas com drill-down completo
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar campanhas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
          />
        </div>
        <button className="flex h-9 items-center gap-2 rounded-lg border border-input px-3 text-sm text-muted-foreground transition-colors hover:bg-muted">
          <Filter className="h-4 w-4" />
          Filtros
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Campanha
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Gasto
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Impressoes
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Cliques
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                CTR
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Conv.
              </th>
              <th className="w-10 px-2 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((campaign) => (
              <>
                {/* Campaign Row */}
                <tr
                  key={campaign.id}
                  className="border-b border-border transition-colors hover:bg-muted/20"
                >
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleCampaign(campaign.id)}
                      className="flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      {campaign.adSets.length > 0 &&
                        (expandedCampaigns.has(campaign.id) ? (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        ))}
                      {campaign.adSets.length === 0 && (
                        <span className="w-4" />
                      )}
                      {campaign.name}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={campaign.status} />
                  </td>
                  <MetricCell value={campaign.spend} format="currency" />
                  <MetricCell value={campaign.impressions} format="number" />
                  <MetricCell value={campaign.clicks} format="number" />
                  <MetricCell value={campaign.ctr} format="percent" />
                  <MetricCell value={campaign.conversions} format="number" />
                  <td className="px-2 py-3">
                    <button className="rounded p-1 text-muted-foreground hover:bg-muted">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>

                {/* Ad Set Rows */}
                {expandedCampaigns.has(campaign.id) &&
                  campaign.adSets.map((adSet) => (
                    <>
                      <tr
                        key={adSet.id}
                        className="border-b border-border/50 bg-muted/10 transition-colors hover:bg-muted/20"
                      >
                        <td className="px-4 py-2.5 pl-10">
                          <button
                            onClick={() => toggleAdSet(adSet.id)}
                            className="flex items-center gap-2 text-sm text-foreground/80"
                          >
                            {adSet.ads.length > 0 &&
                              (expandedAdSets.has(adSet.id) ? (
                                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                              ) : (
                                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                              ))}
                            {adSet.name}
                          </button>
                        </td>
                        <td className="px-4 py-2.5">
                          <StatusBadge status={adSet.status} />
                        </td>
                        <MetricCell value={adSet.spend} format="currency" />
                        <MetricCell
                          value={adSet.impressions}
                          format="number"
                        />
                        <MetricCell value={adSet.clicks} format="number" />
                        <MetricCell value={adSet.ctr} format="percent" />
                        <MetricCell
                          value={adSet.conversions}
                          format="number"
                        />
                        <td className="px-2 py-2.5" />
                      </tr>

                      {/* Ad Rows */}
                      {expandedAdSets.has(adSet.id) &&
                        adSet.ads.map((ad) => (
                          <tr
                            key={ad.id}
                            className="border-b border-border/30 bg-muted/5 transition-colors hover:bg-muted/15"
                          >
                            <td className="px-4 py-2 pl-16">
                              <span className="text-sm text-foreground/60">
                                {ad.name}
                              </span>
                            </td>
                            <td className="px-4 py-2">
                              <StatusBadge status={ad.status} />
                            </td>
                            <MetricCell value={ad.spend} format="currency" />
                            <MetricCell
                              value={ad.impressions}
                              format="number"
                            />
                            <MetricCell value={ad.clicks} format="number" />
                            <MetricCell value={ad.ctr} format="percent" />
                            <MetricCell
                              value={ad.conversions}
                              format="number"
                            />
                            <td className="px-2 py-2" />
                          </tr>
                        ))}
                    </>
                  ))}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
