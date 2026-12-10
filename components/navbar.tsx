"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/button";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

function Logo() {
  return (
    <Link className="flex items-center gap-2.5" aria-label="PadelXtreme, naar de homepage" href="/">
      <Image src="/images/logo.png" alt="" width={48} height={48} priority className="h-8 w-auto" />
      <span className="wordmark hidden text-sm sm:inline sm:text-base">
        Padel<span className="text-accent">Xtreme</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // menu sluiten bij navigeren
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-(--duration-base)",
        scrolled || open ? "border-b border-line bg-ink-deep/92 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Hoofdnavigatie" className="mx-auto flex h-18 max-w-(--width-content) items-center justify-between gap-6 px-(--gutter)">
        <Logo />
        <ul className="hidden items-center gap-1 xl:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "block rounded-full px-4 py-2 text-[11px] font-black tracking-[0.14em] whitespace-nowrap uppercase transition-colors",
                  isActive(item.href) ? "text-accent" : "text-muted hover:bg-white/5 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <Button href={site.membershipHref} variant="secondary" size="sm" className="hidden sm:inline-flex">
            Lid worden
          </Button>
          <Button href={site.bookingHref} external size="sm">
            Huur een baan
          </Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobiel-menu"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            className="flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-white/10 xl:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>
      <div id="mobiel-menu" hidden={!open} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-accent-line bg-ink-deep px-(--gutter) py-8 xl:hidden">
        <ul className="flex flex-col">
          {site.nav.map((item) => (
            <li key={item.href} className="border-b border-line last:border-0">
              <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={cn("title-card block py-4", isActive(item.href) && "text-accent")}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href={site.membershipHref} variant="secondary" size="lg" fullWidth>
            Lid worden
          </Button>
        </div>
      </div>
    </header>
  );
}
