import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AppLayout } from "@/components/layout/AppLayout"
import { Auth } from "@/pages/Auth"
import { Dashboard } from "@/pages/Dashboard"
import { Campaigns } from "@/pages/Campaigns"
import { Automations } from "@/pages/Automations"
import { AiChat } from "@/pages/AiChat"
import { Insights } from "@/pages/Insights"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/w/:slug" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="automations" element={<Automations />} />
          <Route path="ai" element={<AiChat />} />
          <Route path="insights" element={<Insights />} />
        </Route>
        <Route path="*" element={<Navigate to="/w/demo" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
