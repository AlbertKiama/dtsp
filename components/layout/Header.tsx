'use client';

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { COMPANY_CONTACTS, PRIMARY_PHONE, PRIMARY_WHATSAPP } from "@/lib/constants";

const logo = "/logo_android.png";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" },
];

const MOBILE_MENU_ID = "mobile-menu-panel";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMobileMenu();
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const firstLink = mobileMenuRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, closeMobileMenu]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="bg-primary text-primary-foreground">
        <div className="container flex h-10 items-center justify-between text-sm">
          <span className="hidden sm:block">Licensed Security Services Across Kenya</span>
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex items-center gap-2 hover:text-accent transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-haspopup="menu"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call</span>
                <ChevronDown className="h-3 w-3" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-background border-border">
                {COMPANY_CONTACTS.phones.map((phone) => (
                  <DropdownMenuItem key={phone.number} asChild>
                    <a href={`tel:${phone.number}`} className="flex items-center gap-2 cursor-pointer">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>{phone.number}</span>
                      <span className="text-muted-foreground text-xs">({phone.label})</span>
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <a
              href={`https://wa.me/${PRIMARY_WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>
        </div>
      </div>

      <nav className="container flex h-16 items-center justify-between" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3">
          <img src={logo} alt="Diamond Trail Security" className="h-16 w-auto" width={64} height={56} />
          <div className="hidden sm:block">
            <span className="font-display text-lg font-bold text-foreground">Diamond Trail</span>
            <span className="block text-xs text-muted-foreground">Security Services</span>
          </div>
        </Link>

        <div className="hidden lg:flex lg:items-center lg:gap-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                isActive(item.href)
                  ? "text-accent bg-accent/10"
                  : "text-foreground hover:text-accent hover:bg-accent/5"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <Button asChild variant="outline" size="sm">
            <a href={`tel:${PRIMARY_PHONE}`}>
              <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
              Call Us
            </a>
          </Button>
          <Button asChild size="sm" className="bg-accent hover:bg-accent/90">
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="lg:hidden min-h-11 min-w-11 flex items-center justify-center text-foreground rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls={MOBILE_MENU_ID}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div
          id={MOBILE_MENU_ID}
          ref={mobileMenuRef}
          className="lg:hidden border-t border-border bg-background"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="container py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={closeMobileMenu}
                className={`block px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                  isActive(item.href)
                    ? "text-accent bg-accent/10"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <Button asChild className="w-full bg-accent hover:bg-accent/90">
                <Link href="/contact" onClick={closeMobileMenu}>
                  Get a Free Quote
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href={`tel:${PRIMARY_PHONE}`}>
                  <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
