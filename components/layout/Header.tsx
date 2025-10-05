"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { navigation } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-asc-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <Shield className="h-8 w-8 text-asc-primary transition-transform group-hover:scale-110" />
          <span className="text-xl font-bold text-asc-neutral-900">
            GotScammed<span className="text-asc-primary">.org</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:space-x-6">
          {navigation.main.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-asc-primary",
                isActive(item.href)
                  ? "text-asc-primary"
                  : "text-asc-neutral-600"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex">
          <Link href="/report">
            <Button variant="primary" size="md">
              Report a Scam
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden -m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-asc-neutral-600 hover:text-asc-primary transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="sr-only">Toggle menu</span>
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-asc-neutral-200 bg-white">
          <div className="space-y-1 px-4 py-4">
            {navigation.main.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "block rounded-lg px-3 py-2 text-base font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-asc-primary/10 text-asc-primary"
                    : "text-asc-neutral-600 hover:bg-asc-neutral-100 hover:text-asc-neutral-900"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4">
              <Link href="/report" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" size="lg" className="w-full">
                  Report a Scam
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
