"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, type NavItem } from "@/lib/site";
import Icon from "../ui/Icon";
import { Logo } from "../ui/Logo";

function isItemActive(item: NavItem, path: string) {
  if (item.href === "/") return path === "/";
  if (item.children) {
    return (
      path === item.href ||
      item.children.some((c) => c.href.split("#")[0] === path)
    );
  }
  return item.href.split("#")[0] === path && !item.href.includes("#");
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setDropdown(null);
    setOpen(false);
  }, [path]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setDropdown(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDropdown(null);
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-sand bg-cream/95 backdrop-blur"
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <div className="flex justify-start">
          <Logo
            image="/images/logo/logo.png"
            alt="R3R NextGen"
            className="w-24 sm:w-32"
          />
        </div>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {nav.map((n) => {
            const active = isItemActive(n, path);
            if (n.children) {
              const isOpen = dropdown === n.label;
              return (
                <div
                  key={n.label}
                  className="relative"
                  onMouseEnter={() => setDropdown(n.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setDropdown(isOpen ? null : n.label)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition hover:text-ember ${
                      isOpen
                        ? "bg-sand text-leaf-dark"
                        : active
                          ? "text-ember"
                          : "text-ink"
                    }`}
                  >
                    {n.label}
                    <Icon
                      name="chevronDown"
                      size={14}
                      className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-1/2 top-full z-50 w-[min(92vw,44rem)] -translate-x-1/2 pt-2">
                      <div className="grid grid-cols-3 divide-x divide-sand rounded-2xl border border-sand bg-white p-2 shadow-lg">
                        {n.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setDropdown(null)}
                            className="group flex flex-col gap-2 rounded-xl p-4 transition-colors hover:bg-cream"
                          >
                            <span className="text-leaf-dark transition-colors group-hover:text-ember">
                              <Icon
                                name={child.icon}
                                size={22}
                                strokeWidth={1.6}
                              />
                            </span>
                            <span className="text-sm font-bold text-leaf-dark group-hover:text-ember">
                              {child.label}
                            </span>
                            <span className="text-xs leading-relaxed text-muted">
                              {child.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`text-[13px] font-semibold transition hover:text-ember ${active ? "text-ember" : "text-ink"}`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/contact" className="btn-primary whitespace-nowrap px-3! py-1.5! text-xs! sm:px-4! sm:py-2! sm:text-sm!">
            Enquire Now
          </Link>
          <button
            className="lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-sand bg-cream lg:hidden"
        >
          <div className="container-page flex flex-col py-2">
            {nav.map((n) => {
              if (n.children) {
                const expanded = mobileExpanded === n.label;
                return (
                  <div key={n.label} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileExpanded(expanded ? null : n.label)
                      }
                      className="flex items-center justify-between py-3 text-left text-sm font-semibold"
                    >
                      <span>{n.label}</span>
                      <Icon
                        name="chevronDown"
                        size={16}
                        className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>
                    {expanded && (
                      <div className="mb-2 flex flex-col gap-1 border-l-2 border-leaf/20 pl-4">
                        {n.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="py-2 text-sm text-ink/90 hover:text-ember"
                          >
                            <span className="block font-semibold">
                              {child.label}
                            </span>
                            <span className="block text-xs text-muted">
                              {child.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-sm font-semibold"
                >
                  {n.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
