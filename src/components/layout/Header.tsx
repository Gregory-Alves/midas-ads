import { Bell, ChevronDown, LogOut } from "lucide-react"
import { useState } from "react"
import { useAuth } from "@/hooks/useAuth"

const adAccounts = [
  { id: "act_123456789", name: "Midas Ads - Principal" },
  { id: "act_987654321", name: "Cliente Demo" },
]

export function Header() {
  const [selectedAccount, setSelectedAccount] = useState(adAccounts[0])
  const [showDropdown, setShowDropdown] = useState(false)
  const { user, signOut } = useAuth()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-sm">
      {/* Account Selector */}
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 rounded-lg border border-input px-3 py-2 text-sm transition-colors hover:bg-muted"
        >
          <div className="h-2 w-2 rounded-full bg-success" />
          <span className="font-medium text-foreground">
            {selectedAccount.name}
          </span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>

        {showDropdown && (
          <div className="absolute left-0 top-full mt-1 w-64 rounded-lg border border-border bg-popover p-1 shadow-lg">
            {adAccounts.map((account) => (
              <button
                key={account.id}
                onClick={() => {
                  setSelectedAccount(account)
                  setShowDropdown(false)
                }}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-muted"
              >
                <div className="h-2 w-2 rounded-full bg-success" />
                <div className="text-left">
                  <div className="font-medium">{account.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {account.id}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
        </button>

        <div className="h-6 w-px bg-border" />

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {user?.email?.[0]?.toUpperCase() ?? "M"}
          </div>
          <span className="text-sm text-muted-foreground">
            {user?.email ?? "demo@midas.com"}
          </span>
          <button
            onClick={signOut}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
