import { useState } from "react"
import { Link, Outlet } from "react-router-dom"
import { Building2, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { UserMenu } from "@/features/auth/components/UserMenu"
import { useAuthStore } from "@/features/auth/store/auth-store"
import { NotificationBell } from "@/features/notifications/components/NotificationBell"

interface NavLink {
  to: string
  label: string
}

function useNavLinks(): NavLink[] {
  const user = useAuthStore((s) => s.user)
  const links: NavLink[] = [{ to: "/listings", label: "Browse" }]

  if (user?.roles.includes("SELLER")) {
    links.push({ to: "/my-listings", label: "My listings" })
    links.push({ to: "/referrals/incoming", label: "Incoming referrals" })
  }
  if (user?.roles.includes("PARTNER")) {
    links.push({ to: "/referrals/mine", label: "My referrals" })
  }
  if (user?.roles.includes("SELLER") || user?.roles.includes("PARTNER")) {
    links.push({ to: "/earnings", label: "Earnings" })
  }

  return links
}

export function AppLayout() {
  const links = useNavLinks()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="flex items-center gap-2 font-semibold">
              <Building2 className="size-5" />
              RR Estate
            </Link>
            <nav className="hidden items-center gap-4 text-sm text-muted-foreground md:flex">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-1">
            <NotificationBell />
            <UserMenu />
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open menu"
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="mt-8 flex flex-col gap-1 px-4">
                  {links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-3 py-2 text-sm hover:bg-muted"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
