"use client";

import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Contact, Logo } from "./Brand";
import { navigation } from "@/config";

function Links() {
  return navigation.map(([label, href]) => (
    <a key={href} href={href}>
      {label}
    </a>
  ));
}

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = menu.current!;
    const update = () =>
      header.current?.classList.toggle("scrolled", window.scrollY > 12);
    const closeOutside = (e: Event) => {
      if (!el.contains(e.target as Node)) el.open = false;
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        el.open = false;
        el.querySelector("summary")?.focus();
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header ref={header} className="site-head">
      <div className="wrap flex items-center justify-between">
        <Logo />
        <nav className="main-nav flex" aria-label="Principal">
          <Links />
        </nav>
        <Contact variant="nav">Diagnóstico gratuito</Contact>
        <details ref={menu} className="mobile-menu">
          <summary aria-label="Menu de navegação">
            <Menu />
            <X />
          </summary>
          <nav
            aria-label="Navegação móvel"
            onClick={() => {
              if (menu.current) menu.current.open = false;
            }}
          >
            <Links />
          </nav>
        </details>
      </div>
    </header>
  );
}
