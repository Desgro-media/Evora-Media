"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Actions";
import { Close, Menu } from "@/components/ui/icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { brand, nav, navCta } from "@/data/content";

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="block shrink-0" aria-label={`${brand.name}, home`}>
      <Image src={brand.logo.src} alt="" width={brand.logo.width} height={brand.logo.height} sizes="96px" loading="eager" className="h-12 w-auto lg:h-16" />
    </Link>
  );
}

export function Header({ solid = false }: { solid?: boolean }) {
  const pathname = usePathname();
  // Project pages count as part of "Our work".
  const current = (href: string) => (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? ("page" as const) : undefined);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    // Leave the full-screen menu if the window grows to the desktop layout.
    const desktop = matchMedia("(min-width: 1024px)");
    const closeMenu = () => menu.current?.close();
    desktop.addEventListener("change", closeMenu);
    return () => {
      window.removeEventListener("scroll", update);
      desktop.removeEventListener("change", closeMenu);
    };
  }, []);

  const close = () => menu.current?.close();
  const bar = "shell flex h-18 items-center justify-between lg:h-22";

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${solid || scrolled ? "border-ivory/10 bg-navy" : "border-ivory/15 bg-transparent"}`}>
      <div className={bar}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(item.href)} className="border-b border-transparent py-2 text-[0.9375rem] transition-colors duration-300 hover:text-gold aria-[current=page]:border-gold aria-[current=page]:text-gold">{item.label}</Link>
          ))}
          <ButtonLink variant="outline" href={navCta.href}>{navCta.label}</ButtonLink>
        </nav>
        <button type="button" onClick={() => menu.current?.showModal()} aria-haspopup="dialog" aria-label="Open menu" className="-mr-3 grid size-12 place-items-center lg:hidden">
          <Menu />
        </button>
      </div>

      <dialog ref={menu} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-navy text-ivory open:animate-[rise_0.5s_var(--ease-calm)_both] lg:hidden">
        <div className="flex min-h-full flex-col">
          <div className={`${bar} shrink-0`}>
            <Logo onClick={close} />
            <button type="button" onClick={close} aria-label="Close menu" className="-mr-3 grid size-12 place-items-center"><Close /></button>
          </div>
          <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center py-8">
            <ul className="border-t border-ivory/15">
              {[{ label: "Home", href: "/" }, ...nav, navCta].map((item) => (
                <li key={item.label} className="border-b border-ivory/15">
                  <Link href={item.href} onClick={close} aria-current={current(item.href)} className="block py-4 font-display text-[1.875rem] leading-tight tracking-[-0.04em] aria-[current=page]:text-gold">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="shell pb-10">
            <p className="eyebrow text-ivory/70">WhatsApp</p>
            <WhatsAppLink placement="menu" className="inline-block py-2 text-xl text-gold">{brand.whatsapp.display}</WhatsAppLink>
          </div>
        </div>
      </dialog>
    </header>
  );
}
