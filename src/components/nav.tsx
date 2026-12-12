"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoWordmark } from "./logo";
import { usePyrion } from "@/lib/store";

const LINKS = [
  { href: "/dashboard", label: "Panel" },
  { href: "/deck", label: "Colección" },
];

export function Nav() {
  const pathname = usePathname();
  const { state, resetDemo } = usePyrion();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-obsidian/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link href="/" className="transition-opacity hover:opacity-80">
          <LogoWordmark />
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 transition-colors ${
                  active
                    ? "bg-surface-2 text-white"
                    : "text-muted hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {state.profile && (
            <button
              type="button"
              onClick={resetDemo}
              className="ml-2 rounded-lg px-3 py-2 text-xs text-muted transition-colors hover:text-ember"
            >
              Reiniciar demo
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
