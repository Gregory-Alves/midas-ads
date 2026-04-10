import {
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

type InsightType = "opportunity" | "warning" | "info"

interface Insight {
  id: string
  type: InsightType
  title: string
  description: string
  impact: string
  confidence: number
}

const insights: Insight[] = [
  {
    id: "i1",
    type: "opportunity",
    title: "Aumentar budget do Retargeting",
    description:
      "A campanha 'Retargeting - Visitantes 30d' tem ROAS de 3.2x, acima da media da conta (2.1x). Aumentar o budget em 20% pode gerar ~62 conversoes adicionais.",
    impact: "+R$ 3.200 em receita estimada",
    confidence: 87,
  },
  {
    id: "i2",
    type: "warning",
    title: "CPC crescente em Prospeccao",
    description:
      "O CPC da campanha 'Prospeccao Q2' aumentou 18% nos ultimos 7 dias, de R$ 0.31 para R$ 0.37. Se a tendencia continuar, o ROAS cairá abaixo de 2.0x em ~5 dias.",
    impact: "Risco de -R$ 840/semana",
    confidence: 72,
  },
  {
    id: "i3",
    type: "opportunity",
    title: "Criativos em video performam 2.3x melhor",
    description:
      "Anuncios em formato video tem CTR medio de 3.1% vs 1.35% para imagens estaticas. Considere converter os top 3 criativos estaticos para video.",
    impact: "+45% CTR estimado",
    confidence: 91,
  },
  {
    id: "i4",
    type: "info",
    title: "Melhor horario: 19h-22h",
    description:
      "Suas conversoes se concentram entre 19h e 22h (42% do total). Considere aumentar a distribuicao de budget nesse horario via dayparting.",
    impact: "+15% eficiencia estimada",
    confidence: 68,
  },
  {
    id: "i5",
    type: "warning",
    title: "Frequencia alta em Brand Awareness",
    description:
      "A frequencia media chegou a 4.2x na ultima semana. Isso pode causar fadiga de anuncio e aumento de custos. Considere pausar e renovar criativos.",
    impact: "Risco de +30% CPM",
    confidence: 79,
  },
]

const typeConfig = {
  opportunity: {
    icon: TrendingUp,
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-warning",
    bg: "bg-warning/10",
    border: "border-warning/20",
  },
  info: {
    icon: Lightbulb,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
}

export function Insights() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Insights IA</h1>
        <p className="text-sm text-muted-foreground">
          Sugestoes inteligentes baseadas na analise dos seus dados
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-success/20 bg-success/5 p-4 text-center">
          <TrendingUp className="mx-auto mb-2 h-6 w-6 text-success" />
          <div className="text-2xl font-bold text-success">3</div>
          <div className="text-xs text-muted-foreground">Oportunidades</div>
        </div>
        <div className="rounded-xl border border-warning/20 bg-warning/5 p-4 text-center">
          <AlertTriangle className="mx-auto mb-2 h-6 w-6 text-warning" />
          <div className="text-2xl font-bold text-warning">2</div>
          <div className="text-xs text-muted-foreground">Alertas</div>
        </div>
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-center">
          <Lightbulb className="mx-auto mb-2 h-6 w-6 text-primary" />
          <div className="text-2xl font-bold text-primary">5</div>
          <div className="text-xs text-muted-foreground">Total Insights</div>
        </div>
      </div>

      {/* Insights List */}
      <div className="space-y-4">
        {insights.map((insight) => {
          const config = typeConfig[insight.type]
          return (
            <div
              key={insight.id}
              className={cn(
                "rounded-xl border bg-card p-5 transition-all hover:shadow-md",
                config.border
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn("rounded-lg p-2", config.bg)}>
                  <config.icon className={cn("h-5 w-5", config.color)} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-foreground">
                      {insight.title}
                    </h3>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {insight.confidence}% confianca
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {insight.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={cn("text-sm font-medium", config.color)}
                    >
                      {insight.impact}
                    </span>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-1 rounded-lg bg-success/10 px-3 py-1.5 text-xs font-medium text-success transition-colors hover:bg-success/20">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Aplicar
                      </button>
                      <button className="flex items-center gap-1 rounded-lg bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/80">
                        <XCircle className="h-3.5 w-3.5" />
                        Ignorar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
