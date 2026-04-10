import { useState } from "react"
import { Zap, Plus, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface Rule {
  id: string
  name: string
  condition: string
  action: string
  enabled: boolean
}

const initialRules: Rule[] = [
  {
    id: "r1",
    name: "Pausar CPC alto",
    condition: "CPC > R$ 2.00 por 3 dias",
    action: "Pausar campanha",
    enabled: true,
  },
  {
    id: "r2",
    name: "Aumentar budget bom ROAS",
    condition: "ROAS > 3.0 por 7 dias",
    action: "Aumentar budget em 20%",
    enabled: true,
  },
  {
    id: "r3",
    name: "Alerta CTR baixo",
    condition: "CTR < 1% por 2 dias",
    action: "Enviar notificacao",
    enabled: false,
  },
  {
    id: "r4",
    name: "Pausar sem conversao",
    condition: "0 conversoes em 5 dias",
    action: "Pausar ad set",
    enabled: true,
  },
]

export function Automations() {
  const [rules, setRules] = useState<Rule[]>(initialRules)

  function toggleRule(id: string) {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    )
  }

  function deleteRule(id: string) {
    setRules((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Automacoes</h1>
          <p className="text-sm text-muted-foreground">
            Regras automaticas para otimizar suas campanhas
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Nova Regra
        </button>
      </div>

      <div className="grid gap-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className={cn(
              "rounded-xl border p-5 transition-all",
              rule.enabled
                ? "border-primary/20 bg-card"
                : "border-border bg-card opacity-60"
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "mt-0.5 rounded-lg p-2",
                    rule.enabled ? "bg-primary/10" : "bg-muted"
                  )}
                >
                  <Zap
                    className={cn(
                      "h-4 w-4",
                      rule.enabled ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{rule.name}</h3>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground/70">
                        Se:{" "}
                      </span>
                      {rule.condition}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground/70">
                        Entao:{" "}
                      </span>
                      {rule.action}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Toggle */}
                <button
                  onClick={() => toggleRule(rule.id)}
                  className={cn(
                    "relative h-6 w-11 rounded-full transition-colors",
                    rule.enabled ? "bg-primary" : "bg-muted"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
                      rule.enabled ? "left-5.5" : "left-0.5"
                    )}
                  />
                </button>
                <button
                  onClick={() => deleteRule(rule.id)}
                  className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
