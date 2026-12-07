
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Programmes", href: "/programmes" },
  { name: "Gallery", href: "/gallery" },
  { name: "Admissions", href: "/admissions" },
  { name: "Events", href: "/events" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-[#B28A45]/40 bg-[#35111C] shadow-lg">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-3 md:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-3"
        >
          <div className="shrink-0 rounded-full border border-[#D6B46A] bg-white p-1">
            <Image
              src="/gallery/logo.jpg"
              alt="Nrithya Dhama logo"
              width={64}
              height={64}
              priority
              className="h-12 w-12 rounded-full object-contain md:h-14 md:w-14"
            />
          </div>

          <div className="min-w-0">
            <h1 className="whitespace-nowrap font-serif text-xl font-semibold tracking-wide text-[#F4EBDD] md:text-2xl">
              Nrithya Dhama
            </h1>
            <p className="mt-1 text-[8px] tracking-[0.22em] text-[#D6B46A] md:text-[10px]">
              TEMPLE OF FINE ARTS
            </p>
          </div>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 xl:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b pb-2 pt-2 text-[12px] font-medium tracking-wide transition-all ${
                  active
                    ? "border-[#D6B46A] text-[#D6B46A]"
                    : "border-transparent text-[#F4EBDD] hover:border-[#D6B46A] hover:text-[#D6B46A]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          <Link
            href="/student-portal"
            className={`ml-2 border px-4 py-3 text-[11px] font-bold tracking-wider transition-all ${
              isActive("/student-portal")
                ? "border-[#D6B46A] bg-[#D6B46A] text-[#35111C]"
                : "border-[#D6B46A] text-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#35111C]"
            }`}
          >
            STUDENT PORTAL
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D6B46A]/60 text-2xl text-[#F4EBDD] xl:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#B28A45]/40 bg-[#35111C] px-6 py-5 xl:hidden"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`border-b border-white/10 px-2 py-3 text-sm ${
                    active
                      ? "font-semibold text-[#D6B46A]"
                      : "text-[#F4EBDD] hover:text-[#D6B46A]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              href="/student-portal"
              onClick={() => setMenuOpen(false)}
              className="mt-3 border border-[#D6B46A] px-4 py-3 text-center text-xs font-bold tracking-widest text-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#35111C]"
            >
              STUDENT PORTAL
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
