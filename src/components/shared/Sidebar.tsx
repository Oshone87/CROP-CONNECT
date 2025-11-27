"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  LayoutDashboard, 
  Store, 
  Sprout, 
  ScanLine, 
  MessageSquare, 
  Settings, 
  LogOut,
  Package,
  ShoppingBag
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import Image from "next/image";

const farmerNavItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Marketplace",
    href: "/marketplace",
    icon: Store,
  },
  {
    title: "My Listings",
    href: "/listings",
    icon: Sprout,
  },
  {
    title: "AI Scan",
    href: "/scan",
    icon: ScanLine,
  },
  {
    title: "Messages",
    href: "/messages",
    icon: MessageSquare,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

const buyerNavItems = [
  {
    title: "Browse Marketplace",
    href: "/buyer",
    icon: ShoppingBag,
  },
  {
    title: "My Orders",
    href: "/buyer/orders",
    icon: Package,
  },
  {
    title: "Messages",
    href: "/buyer/messages",
    icon: MessageSquare,
  },
  {
    title: "Settings",
    href: "/buyer/settings",
    icon: Settings,
  },
];

export function Sidebar({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const currentUser = useStore((state) => state.currentUser);
  const logout = useStore((state) => state.logout);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  // Determine which navigation items to show based on user role
  const navItems = currentUser?.role === "buyer" ? buyerNavItems : farmerNavItems;

  return (
    <div className={isMobile ? "flex h-full w-full flex-col bg-muted/40" : "hidden border-r bg-muted/40 md:block md:w-64 lg:w-72 h-screen sticky top-0"}>
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Image src="/logo.png" alt="Crop Connect" width={24} height={24} className="h-6 w-6" />
            <span className="">Crop Connect</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                  pathname === item.href || (item.href === "/buyer" && pathname.startsWith("/buyer") && pathname !== "/buyer/orders" && pathname !== "/buyer/messages" && pathname !== "/buyer/settings")
                    ? "bg-muted text-primary"
                    : "text-muted-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4">
            <Button variant="outline" className="w-full justify-start gap-2" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Log Out
            </Button>
        </div>
      </div>
    </div>
  );
}
