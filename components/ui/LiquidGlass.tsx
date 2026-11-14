"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface LiquidGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  tint?: "blue" | "gold" | "pearl" | "neutral";
  interactive?: boolean;
}

export function LiquidGlassCard({
  children,
  className,
  tint = "blue",
  interactive = true,
  onMouseMove,
  onMouseLeave,
  ...props
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
    onMouseMove?.(e);
  };

  const handleMouseEnter = () => {
    if (interactive) setIsHovered(true);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interactive) {
      setIsHovered(false);
      setMousePos({ x: 50, y: 50 });
    }
    onMouseLeave?.(e);
  };

  const tintStyles = {
    blue: "liquid-glass-card-blue from-white/85 via-white/60 to-brandBlue-50/40 border-white/80 shadow-brandBlue-900/10",
    gold: "liquid-glass-card-gold from-white/85 via-white/60 to-gold-50/40 border-white/80 shadow-gold-900/10",
    pearl: "liquid-glass-card-pearl from-white/90 via-white/70 to-slate-100/50 border-white/90 shadow-slate-900/10",
    neutral: "liquid-glass-card-neutral from-white/80 via-white/50 to-white/30 border-white/70 shadow-black/5",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "liquid-glass-card relative rounded-3xl backdrop-blur-2xl bg-gradient-to-br border transition-all duration-300 overflow-hidden",
        tintStyles[tint],
        "shadow-[0_12px_36px_-8px_rgba(0,74,173,0.12),inset_0_1.5px_1.5px_0_rgba(255,255,255,0.95),inset_0_-1px_2px_0_rgba(0,74,173,0.06)]",
        isHovered && "shadow-[0_20px_48px_-10px_rgba(0,74,173,0.22),inset_0_2px_2px_0_rgba(255,255,255,1)] -translate-y-1",
        className
      )}
      {...props}
    >
      {/* Dynamic Optical Refraction Spot following cursor */}
      {interactive && (
        <div
          className="liquid-glass-spot pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(400px circle at ${mousePos.x}% ${mousePos.y}%, rgba(56, 189, 248, 0.16), transparent 70%)`,
          }}
        />
      )}

      {/* Iridescent Specular Rim Glaze */}
      <div className="liquid-glass-rim pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

      {/* Content wrapper */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface LiquidGlassPillProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  dotColor?: string;
  glow?: boolean;
}

export function LiquidGlassPill({
  children,
  className,
  dotColor = "bg-brandBlue-500",
  glow = false,
  ...props
}: LiquidGlassPillProps) {
  return (
    <div
      className={cn(
        "liquid-glass-pill-item inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-tight",
        "bg-white/80 backdrop-blur-xl border border-white/90",
        "shadow-[0_4px_16px_-2px_rgba(0,74,173,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)]",
        "text-navy-950 transition-all duration-200 hover:scale-[1.02] hover:bg-white/90",
        glow && "shadow-[0_0_20px_rgba(0,74,173,0.18)]",
        className
      )}
      {...props}
    >
      {dotColor && (
        <span className="relative flex h-2 w-2">
          <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", dotColor)} />
          <span className={cn("relative inline-flex rounded-full h-2 w-2", dotColor)} />
        </span>
      )}
      {children}
    </div>
  );
}

interface LiquidGlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "subtle";
  size?: "sm" | "md" | "lg";
}

export function LiquidGlassButton({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: LiquidGlassButtonProps) {
  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs rounded-full",
    md: "px-5 py-2.5 text-sm rounded-full",
    lg: "px-7 py-3.5 text-base rounded-full font-bold",
  };

  const variantStyles = {
    primary:
      "liquid-glass-btn-primary bg-gradient-to-r from-brandBlue-600 via-brandBlue-500 to-blue-600 text-white border-white/40 shadow-[0_8px_24px_-4px_rgba(0,74,173,0.4),inset_0_1.5px_1.5px_rgba(255,255,255,0.45)] hover:shadow-[0_12px_32px_-4px_rgba(0,74,173,0.55),inset_0_2px_2px_rgba(255,255,255,0.6)] hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "liquid-glass-btn-secondary bg-white/80 hover:bg-white/95 text-brandBlue-700 border-white shadow-[0_4px_16px_-2px_rgba(0,74,173,0.1),inset_0_1.5px_1.5px_rgba(255,255,255,0.9)] hover:shadow-[0_8px_24px_-2px_rgba(0,74,173,0.18)] hover:-translate-y-0.5 active:translate-y-0",
    subtle:
      "liquid-glass-btn-subtle bg-slate-100/70 hover:bg-white text-navy-800 border-white/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]",
  };

  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center gap-2 font-semibold tracking-tight backdrop-blur-xl border transition-all duration-200 active:scale-[0.98] cursor-pointer",
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent rounded-t-full opacity-60" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

interface LiquidGlassDockProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function LiquidGlassDock({ children, className, ...props }: LiquidGlassDockProps) {
  return (
    <div
      className={cn(
        "liquid-glass-dock-bar inline-flex items-center p-1.5 rounded-full backdrop-blur-2xl bg-white/75 border border-white/80",
        "shadow-[0_16px_40px_-12px_rgba(0,74,173,0.15),0_2px_6px_rgba(0,0,0,0.03),inset_0_1px_2px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(0,74,173,0.06)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
