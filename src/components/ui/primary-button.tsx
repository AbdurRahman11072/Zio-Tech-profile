"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { handleSectionScroll } from "@/lib/scroll-utils";

export type GlowLevel = "sm" | "md" | "lg" | "none";

export interface PrimaryButtonProps {
  text?: string;
  children?: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  containerClassName?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "white" | "dark" | "outline";
  glow?: GlowLevel | boolean;
  glowClassName?: string;
  icon?: React.ReactNode;
  customArrow?: React.ReactNode;
  fullWidth?: boolean;
  px?: React.CSSProperties["paddingLeft"];
  py?: React.CSSProperties["paddingTop"];
  pl?: React.CSSProperties["paddingLeft"];
  pr?: React.CSSProperties["paddingRight"];
  bgColor?: React.CSSProperties["background"];
  textColor?: React.CSSProperties["color"];
  textSize?: React.CSSProperties["fontSize"];
  showArrow?: boolean;
  arrowWidth?: React.CSSProperties["width"];
  arrowHeight?: React.CSSProperties["height"];
  arrowStroke?: number;
  arrowBg?: React.CSSProperties["backgroundColor"];
  arrowBgSize?: React.CSSProperties["width"];
  target?: string;
  rel?: string;
  disabled?: boolean;
  dataCalLink?: string;
}

const sizeClasses = {
  sm: {
    button: "pl-4 sm:pl-5 pr-1.5 py-1.5 text-xs sm:text-sm gap-2.5 font-medium",
    arrowBadge: "w-7 h-7 sm:w-8 sm:h-8",
    arrowIcon: "w-4 h-4 sm:w-4.5 sm:h-4.5",
  },
  md: {
    button: "pl-5 sm:pl-6 pr-1.5 sm:pr-2 py-1.5 sm:py-2 text-[14px] sm:text-[15px] gap-3.5 font-medium",
    arrowBadge: "w-8 h-8 sm:w-9 sm:h-9",
    arrowIcon: "w-4 h-4 sm:w-4.5 sm:h-4.5",
  },
  lg: {
    button: "pl-6 sm:pl-8 pr-2 sm:pr-2.5 py-2 sm:py-2.5 text-[15px] sm:text-[18px] gap-4 font-medium",
    arrowBadge: "w-8 h-8 sm:w-11 sm:h-11",
    arrowIcon: "w-4 h-4 sm:w-6 sm:h-6",
  },
};

const variantClasses = {
  primary: {
    button:
      "bg-primary hover:bg-[#046BA3] text-white shadow-[0_0_28px_rgba(5,135,202,0.4)]",
    arrowBadge: "bg-white text-primary",
    arrowIcon: "text-primary",
  },
  white: {
    button: "bg-white hover:bg-slate-100 text-[#0C1A29]",
    arrowBadge: "bg-primary text-white",
    arrowIcon: "text-white",
  },
  dark: {
    button:
      "bg-[#103A5E] hover:bg-[#0D2E4D] dark:bg-[#132338] dark:hover:bg-[#1C3A5E] text-white border border-[#103A5E]/20 dark:border-[#5EC2F0]/20 shadow-[0_8px_22px_rgba(16,58,94,0.22)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.3)]",
    arrowBadge: "bg-white/15 dark:bg-white/10 text-white",
    arrowIcon: "text-white",
  },
  outline: {
    button:
      "bg-white/80 dark:bg-transparent hover:bg-[#0587CA]/10 dark:hover:bg-[#0587CA]/12 text-[#10192B] dark:text-white border border-[#103A5E]/22 dark:border-[#5EC2F0]/25",
    arrowBadge: "bg-primary text-white",
    arrowIcon: "text-white",
  },
};

const glowConfig: Record<
  "primary" | "white" | "dark" | "outline",
  Record<"sm" | "md" | "lg", string>
> = {
  primary: {
    sm: "absolute -inset-1 sm:-inset-1.5 bg-[#06B6D4]/25 rounded-full blur-lg group-hover:bg-[#06B6D4]/40 group-hover:blur-xl transition-all duration-500 pointer-events-none",
    md: "absolute -inset-2 sm:-inset-2.5 bg-[#0587CA]/35 rounded-full blur-xl group-hover:bg-[#06B6D4]/55 group-hover:blur-2xl transition-all duration-500 pointer-events-none",
    lg: "absolute -inset-3 sm:-inset-4 bg-[#0587CA]/45 rounded-full blur-2xl group-hover:bg-[#06B6D4]/65 group-hover:blur-3xl transition-all duration-500 pointer-events-none",
  },
  white: {
    sm: "absolute -inset-1 sm:-inset-1.5 bg-white/15 rounded-full blur-lg group-hover:bg-white/25 group-hover:blur-xl transition-all duration-500 pointer-events-none",
    md: "absolute -inset-2 sm:-inset-2.5 bg-white/20 rounded-full blur-xl group-hover:bg-white/35 group-hover:blur-2xl transition-all duration-500 pointer-events-none",
    lg: "absolute -inset-3 sm:-inset-4 bg-white/30 rounded-full blur-2xl group-hover:bg-white/45 group-hover:blur-3xl transition-all duration-500 pointer-events-none",
  },
  dark: {
    sm: "absolute -inset-1 sm:-inset-1.5 bg-[#06B6D4]/10 rounded-full blur-md group-hover:bg-[#06B6D4]/20 transition-all duration-500 pointer-events-none",
    md: "absolute -inset-2 sm:-inset-2.5 bg-[#06B6D4]/10 rounded-full blur-xl group-hover:bg-[#06B6D4]/20 group-hover:blur-2xl transition-all duration-500 pointer-events-none",
    lg: "absolute -inset-3 sm:-inset-4 bg-[#06B6D4]/15 rounded-full blur-2xl group-hover:bg-[#06B6D4]/25 group-hover:blur-3xl transition-all duration-500 pointer-events-none",
  },
  outline: {
    sm: "absolute -inset-1 sm:-inset-1.5 bg-[#06B6D4]/15 rounded-full blur-md transition-all duration-500 pointer-events-none",
    md: "absolute -inset-2 sm:-inset-2.5 bg-[#06B6D4]/25 rounded-full blur-lg transition-all duration-500 pointer-events-none",
    lg: "absolute -inset-3 sm:-inset-4 bg-[#06B6D4]/35 rounded-full blur-xl transition-all duration-500 pointer-events-none",
  },
};

export function PrimaryButton({
  text,
  children,
  href,
  onClick,
  className,
  containerClassName,
  size = "lg",
  variant = "primary",
  glow,
  glowClassName,
  icon,
  customArrow,
  fullWidth = false,
  px,
  py,
  pl,
  pr,
  bgColor,
  textColor,
  textSize,
  showArrow = true,
  arrowWidth,
  arrowHeight,
  arrowStroke = 2,
  arrowBg,
  arrowBgSize,
  target,
  rel,
  type = "button",
  disabled = false,
}: PrimaryButtonProps) {
  const currentSize = sizeClasses[size] || sizeClasses.lg;
  const currentVariant = variantClasses[variant] || variantClasses.primary;

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    if (href && (href.startsWith("/#") || href.startsWith("#"))) {
      handleSectionScroll(e, href);
    }
    if (onClick) {
      onClick(e);
    }
  };

  const resolveGlowLevel = (): "sm" | "md" | "lg" | null => {
    if (glow === false || glow === "none") return null;
    if (glow === "sm" || glow === "md" || glow === "lg") return glow;
    if (glow === true) {
      return size === "sm" ? "sm" : size === "lg" ? "lg" : "md";
    }
    if (variant === "primary" || variant === "white") {
      return size === "sm" ? "sm" : size === "lg" ? "lg" : "md";
    }
    return null;
  };

  const activeGlowLevel = resolveGlowLevel();
  const glowClasses = activeGlowLevel
    ? cn(
        glowConfig[variant]?.[activeGlowLevel] ??
          glowConfig.primary[activeGlowLevel],
        glowClassName
      )
    : null;

  const buttonStyle: React.CSSProperties = {
    ...(px !== undefined && {
      paddingLeft: pl ?? px,
      paddingRight: pr ?? px,
    }),
    ...(pl !== undefined && { paddingLeft: pl }),
    ...(pr !== undefined && { paddingRight: pr }),
    ...(py !== undefined && { paddingTop: py, paddingBottom: py }),
    ...(bgColor !== undefined && { background: bgColor }),
    ...(textColor !== undefined && { color: textColor }),
    ...(textSize !== undefined && { fontSize: textSize }),
  };

  const arrowBadgeStyle: React.CSSProperties = {
    ...(arrowBg ? { backgroundColor: arrowBg } : {}),
    ...(arrowBgSize !== undefined && {
      width: arrowBgSize,
      height: arrowBgSize,
    }),
  };

  const arrowStyle: React.CSSProperties = {
    ...(arrowWidth !== undefined && { width: arrowWidth }),
    ...(arrowHeight !== undefined && { height: arrowHeight }),
  };

  const content = (
    <>
      <span className="inline-flex items-center gap-2 tracking-tight">
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{text ?? children}</span>
      </span>

      {showArrow && (
        <div
          style={arrowBadgeStyle}
          className={cn(
            "rounded-full flex items-center justify-center shrink-0 shadow-sm group-hover:rotate-45 transition-transform duration-300",
            currentSize.arrowBadge,
            currentVariant.arrowBadge
          )}
        >
          {customArrow ?? (
            <ArrowUpRight
              style={arrowStyle}
              strokeWidth={arrowStroke}
              className={cn(currentSize.arrowIcon, currentVariant.arrowIcon)}
            />
          )}
        </div>
      )}
    </>
  );

  const baseButtonClasses = cn(
    "relative z-10 inline-flex items-center rounded-full transition-all duration-300 font-display cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]",
    currentSize.button,
    currentVariant.button,
    fullWidth && "w-full justify-between",
    disabled && "opacity-60 cursor-not-allowed pointer-events-none",
    className
  );

  return (
    <motion.div
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn(
        "relative group inline-flex items-center justify-center",
        fullWidth && "w-full",
        containerClassName
      )}
    >
      {glowClasses && <div className={glowClasses} />}

      {href ? (
        <Link
          href={href}
          target={target}
          rel={rel}
          onClick={handleClick}
          style={buttonStyle}
          className={baseButtonClasses}
        >
          {content}
        </Link>
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={handleClick}
          style={buttonStyle}
          className={baseButtonClasses}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}

export default PrimaryButton;
