"use client";

import { buttonClasses } from "@/components/ui/button";
import { IconClose, IconMenu } from "@/components/ui/icons";
import { headerCta, mainNavLeft, mainNavRight, type NavItem } from "@/content/site";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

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
                "relative inline-flex items-center px-3.5 text-lg font-medium whitespace-nowrap uppercase transition-colors duration-200",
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
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
  className={cn(
    "sticky top-0 z-40 backdrop-blur transition-all duration-500 ease-in-out",
    isScrolled
      ? "border-border bg-surface/98 shadow-md"
      : "border-border bg-surface/95 shadow-none",
  )}
>
      
        {/* CONTENEDOR PRINCIPAL */}
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8 transition-[height] duration-500 ease-in-out motion-reduce:transition-none",
            isScrolled ? "h-25 lg:h-22" : "h-30 lg:h-35",
          )}
        >
          {/* LOGOTIPO A LA IZQUIERDA */}
          <Link
            href="/"
            aria-label="HomeoDetox, ir al inicio"
            className={cn(
              "font-display text-primary-dark shrink-0 font-bold tracking-tight transition-all duration-500 ease-in-out motion-reduce:transition-none",
              isScrolled ? "text-2xl" : "text-4xl lg:text-5xl",
            )}
          >
            HomeoDetox
          </Link>

          {/* NAVEGACIÓN A LA DERECHA */}
          <div className="hidden items-center justify-end gap-5 lg:flex ">
            <nav aria-label="Navegación principal">
              <NavLinks
                items={[...mainNavLeft, ...mainNavRight]}
                className="items-center gap-1 "
              />
            </nav>

            {/* BOTÓN DE CONSULTA */}
            
<Link
  href={headerCta.href}
  className={cn(
    "group ml-1 inline-flex items-center justify-center gap-3",
    "rounded-xl border border-[#8BB99A]/80",
    "bg-[#315D46] px-7 py-3.5",
    "text-lg font-bold tracking-wide text-white",
    "shadow-[0_0_8px_rgba(139,185,154,0.35),0_0_20px_rgba(49,93,70,0.25)]",
    "transition-all duration-300 ease-out",
    "hover:-translate-y-1 hover:border-[#B6D9C2]",
    "hover:shadow-[0_0_12px_rgba(139,185,154,0.65),0_0_28px_rgba(49,93,70,0.4)]",
  )}
>
  {headerCta.label}
  <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  </span>
</Link>

          </div>

          {/* MENÚ MÓVIL */}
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


      {/* NAVEGACIÓN MÓVIL */}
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
