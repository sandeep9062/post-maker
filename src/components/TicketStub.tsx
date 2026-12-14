import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TicketStubProps {
  children: ReactNode;
  className?: string;
  rotate?: number;
  hover?: boolean;
  style?: CSSProperties;
}

/**
 * A ticket-stub / postage-stamp card. Signature motif for Postmark.
 * Perforated left edge, warm paper interior, subtle drop shadow.
 */
export function TicketStub({
  children,
  className,
  rotate = 0,
  hover = true,
  style,
}: TicketStubProps) {
  return (
    <div
      className={cn("relative flex ticket", hover && "ticket-hover", className)}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      {/* Left stub with perforation */}
      <div className="relative w-6 shrink-0 bg-marigold/10 border-r border-dashed border-ink/20">
        <div className="absolute inset-y-0 -left-2 w-4 perforated-left bg-paper" />
      </div>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}

interface StampProps {
  children: ReactNode;
  variant?: "marigold" | "ember" | "sage" | "ink";
  className?: string;
  rotate?: number;
}

export function Stamp({ children, variant = "marigold", className, rotate = -8 }: StampProps) {
  const variantClass =
    variant === "ember"
      ? "stamp-ember"
      : variant === "sage"
        ? "stamp-sage"
        : variant === "ink"
          ? "stamp-ink"
          : "";
  return (
    <span
      className={cn("stamp", variantClass, className)}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
