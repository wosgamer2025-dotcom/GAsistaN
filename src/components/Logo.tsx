"use client";
import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("relative flex items-center justify-center group", className)}>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-150 animate-pulse group-hover:bg-primary/30 transition-colors" />
        
        {/* Logo Body */}
        <div className="relative w-full h-full bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-xl border border-white/20 transform group-hover:rotate-3 group-hover:scale-105 transition-all duration-300">
            <span className="text-primary-foreground font-black text-[1.5em] tracking-tighter drop-shadow-sm">G</span>
            
            {/* Minimalist dot */}
            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
        </div>
    </div>
  );
};


















