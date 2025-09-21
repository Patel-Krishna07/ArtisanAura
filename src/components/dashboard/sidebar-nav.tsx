import Link from "next/link"
import {
  Home,
  LineChart,
  Package,
  Bot,
  Lightbulb,
  User,
  Store
} from "lucide-react"

export function SidebarNav() {
  return (
    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      <Link
        href="/dashboard"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
      >
        <Home className="h-4 w-4" />
        Dashboard
      </Link>
      <Link
        href="/dashboard/products"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
      >
        <Package className="h-4 w-4" />
        Products
      </Link>
        <Link
        href="/marketplace"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
      >
        <Store className="h-4 w-4" />
        Marketplace
      </Link>
       <Link
        href="/dashboard/profile"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
      >
        <User className="h-4 w-4" />
        Artisan Profile
      </Link>
       <h3 className="px-3 pt-4 pb-2 text-xs font-semibold text-muted-foreground/80 tracking-wider">AI TOOLS</h3>
       <Link
        href="/dashboard/ai-assistant"
        className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 text-primary transition-all hover:text-primary"
      >
        <Bot className="h-4 w-4" />
        AI Assistant
      </Link>
      <Link
        href="/dashboard/market-insights"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
      >
        <Lightbulb className="h-4 w-4" />
        Market Insights
      </Link>
    </nav>
  )
}
