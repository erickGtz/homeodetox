"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { IconClose, IconMenu } from "@/components/ui/icons";
import { headerCta, mainNavLeft, mainNavRight, type NavItem } from "@/content/site";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({ items, className }: { items: NavItem[]; className?: string }) {
  const pathname = usePathname();

  return (
    <ul className={cn("flex h-full items-stretch gap-0.5", className)}>
      {items.map((item) => {
        const isActive = isActivePath(pathname, item.href);

        return (
          <li key={item.href} className="flex">
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative inline-flex items-center px-3.5 text-[15px] font-medium whitespace-nowrap uppercase transition-colors duration-200",
                "after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:origin-center after:scale-x-0 after:rounded-full after:bg-primary-dark after:transition-transform after:duration-200",
                isActive
                  ? "text-primary-dark after:scale-x-100"
                  : "text-text-muted hover:text-primary-dark hover:after:scale-x-100",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const SHRINK_AT = 96;
    const EXPAND_AT = 32;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setIsScrolled((wasScrolled) => (wasScrolled ? y > EXPAND_AT : y > SHRINK_AT));
    };

    const handleScroll = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame !== 0) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <header className="border-border bg-surface/95 sticky top-0 z-40 border-b backdrop-blur">
      <div
        className={cn(
          "mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 transition-[height] duration-300 ease-out motion-reduce:transition-none sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-8 lg:px-8",
          isScrolled ? "h-16" : "h-20 lg:h-28",
        )}
      >
        <nav aria-label="Navegación principal" className="hidden h-full justify-end lg:flex">
          <NavLinks items={mainNavLeft} />
        </nav>

        <Link
          href="/"
          aria-label="HomeoDetox, ir al inicio"
          className={cn(
            "font-display text-primary-dark flex items-center justify-self-center font-semibold tracking-tight transition-all duration-300 ease-out motion-reduce:transition-none",
            isScrolled ? "text-2xl" : "text-4xl lg:text-5xl",
          )}
        >
          HomeoDetox
        </Link>

        <nav
          aria-label="Navegación secundaria"
          className="hidden h-full items-stretch justify-start lg:flex"
        >
          <NavLinks items={mainNavRight} />
          <div className="flex items-center">
            <Link
              href={headerCta.href}
              className={buttonClasses({ size: "sm", className: "ml-2 hidden xl:inline-flex" })}
            >
              {headerCta.label}
            </Link>
          </div>
        </nav>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsOpen((open) => !open)}
          className="text-primary inline-flex size-11 items-center justify-center rounded-lg lg:hidden"
        >
          {isOpen ? <IconClose className="size-6" /> : <IconMenu className="size-6" />}
        </button>
      </div>

      {isOpen ? (
        <div id="mobile-nav" className="border-border bg-surface border-t lg:hidden">
          <nav aria-label="Navegación móvil" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col gap-1">
              {[...mainNavLeft, ...mainNavRight].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-text hover:text-primary-dark flex min-h-11 items-center px-3 text-base font-medium uppercase transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={headerCta.href}
              onClick={() => setIsOpen(false)}
              className={buttonClasses({ className: "mt-4 w-full" })}
            >
              {headerCta.label}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
