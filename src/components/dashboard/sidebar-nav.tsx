'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Package, Bot, Lightbulb, User, Store } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SidebarNav() {
  const pathname = usePathname();

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/dashboard/products', label: 'Products', icon: Package },
    { href: '/marketplace', label: 'Marketplace', icon: Store },
    { href: '/dashboard/profile', label: 'Artisan Profile', icon: User },
  ];

  const aiToolsLinks = [
    { href: '/dashboard/ai-assistant', label: 'AI Assistant', icon: Bot },
    { href: '/dashboard/market-insights', label: 'Market Insights', icon: Lightbulb },
  ];
  
  const baseClass = "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary";
  const activeClass = "bg-sidebar-accent text-sidebar-accent-foreground text-primary font-semibold";

  return (
    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      {navLinks.map((link) => (
         <Link
          key={link.href}
          href={link.href}
          className={cn(baseClass, pathname === link.href && activeClass)}
        >
          <link.icon className="h-4 w-4" />
          {link.label}
        </Link>
      ))}

      <h3 className="px-3 pt-4 pb-2 text-xs font-semibold text-muted-foreground/80 tracking-wider">
        AI TOOLS
      </h3>
       {aiToolsLinks.map((link) => (
         <Link
          key={link.href}
          href={link.href}
          className={cn(baseClass, pathname.startsWith(link.href) && activeClass)}
        >
          <link.icon className="h-4 w-4" />
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
