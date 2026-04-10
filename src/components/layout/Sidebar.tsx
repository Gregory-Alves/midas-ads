import { NavLink, useParams } from "react-router-dom"
import {
  LayoutDashboard,
  Megaphone,
  Bot,
  Lightbulb,
  Settings,
  Zap,
  Crown,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "" },
  { icon: Megaphone, label: "Campanhas", path: "campaigns" },
  { icon: Zap, label: "Automacoes", path: "automations" },
  { icon: Bot, label: "Chat IA", path: "ai" },
  { icon: Lightbulb, label: "Insights", path: "insights" },
]

const bottomItems = [
  { icon: Settings, label: "Configuracoes", path: "settings" },
]

export function Sidebar() {
  const { slug = "demo" } = useParams()
  const base = `/w/${slug}`

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-60 flex-col border-r border-sidebar-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-5">
        <Crown className="h-7 w-7 text-primary" />
        <span className="text-xl font-bold tracking-tight text-foreground">
          Midas
        </span>
        <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
          Ads
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path === "" ? base : `${base}/${item.path}`}
            end={item.path === ""}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              )
            }
          >
            <item.icon className="h-4.5 w-4.5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-sidebar-border px-3 py-3">
        {bottomItems.map((item) => (
          <NavLink
            key={item.path}
            to={`${base}/${item.path}`}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              )
            }
          >
            <item.icon className="h-4.5 w-4.5" />
            {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  )
}
