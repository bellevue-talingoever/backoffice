import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "accent-gradient text-on-accent shadow-[0_0_25px_rgba(255,69,0,0.35)] hover:shadow-[0_0_35px_rgba(255,69,0,0.5)]",
  secondary:
    "border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent",
  quiet: "text-muted hover:text-foreground",
};
const sizes = { sm: "h-10 px-5 text-[11px]", md: "h-12 px-6 text-xs", lg: "h-14 px-8 text-sm" };

type Common = {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  withArrow?: boolean;
  fullWidth?: boolean;
};
type LinkProps = Common & { href: string; external?: boolean };
type ButtonProps = Common & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: LinkProps | ButtonProps) {
  const { children, className, variant = "primary", size = "md", withArrow = false, fullWidth = false, ...rest } = props;
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
  if ("href" in rest && rest.href) {
    const { href, external } = rest as LinkProps;
    const inner = (
      <>
        {children}
        {external ? (
          <ExternalLink className="size-4" aria-hidden="true" />
        ) : (
          withArrow && <ArrowRight className="size-4" aria-hidden="true" />
        )}
      </>
    );
    if (external)
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {inner}
        </a>
      );
    if (href.startsWith("#"))
      return (
        <a href={href} className={classes}>
          {inner}
        </a>
      );
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
      {withArrow && <ArrowRight className="size-4" aria-hidden="true" />}
    </button>
  );
}
