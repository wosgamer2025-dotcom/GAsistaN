"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  Bell, 
  User, 
  Settings, 
  Search,
  MessageSquare,
  FileText,
  HelpCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/panel', label: 'Panel', icon: LayoutDashboard },
  { href: '/tasks', label: 'Görevler', icon: CheckSquare },
  { href: '/calendar', label: 'Takvim', icon: Calendar },
  { href: '/assistant', label: 'Asistan', icon: MessageSquare },
  { href: '/notes', label: 'Notlar', icon: FileText },
  { href: '/notifications', label: 'Bildirimler', icon: Bell },
  { href: '/search', label: 'Arama', icon: Search },
];

const secondaryItems = [
  { href: '/profile', label: 'Profil', icon: User },
  { href: '/settings', label: 'Ayarlar', icon: Settings },
  { href: '/help', label: 'Yardım', icon: HelpCircle },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r bg-card hidden md:flex flex-col p-4 z-50">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">G</div>
        <span className="font-bold text-lg tracking-tight text-foreground">G Asistan</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t space-y-1">
        {secondaryItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
      </div>
    </aside>
  );
};

export const MobileNav = () => {
    const pathname = usePathname();
    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 border-t bg-card/80 backdrop-blur-lg flex items-center justify-around px-2 md:hidden z-50">
            {navItems.slice(0, 5).map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link 
                        key={item.href} 
                        href={item.href}
                        className={cn(
                            "flex flex-col items-center justify-center gap-1 min-w-[64px]",
                            isActive ? "text-primary" : "text-muted-foreground"
                        )}
                    >
                        <item.icon size={20} className={cn(isActive && "animate-in zoom-in-75")} />
                        <span className="text-[10px] font-medium">{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}








