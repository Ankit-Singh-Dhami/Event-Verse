"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const navItems = [
    { name: "Timeline", link: "#timeline" },
    { name: "Organizers", link: "#organizers" },
    { name: "Contact", link: "#contact" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody className="border border-neutral-200/60 bg-white/75 shadow-sm backdrop-blur-xl dark:border-neutral-800/60 dark:bg-neutral-950/75">
          <NavbarLogo />
          <NavItems items={navItems} />
          <div className="flex items-center gap-2.5">
            <SignedOut>
              <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                <NavbarButton
                  variant="secondary"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
                >
                  Login
                </NavbarButton>
              </SignInButton>

              <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
                <NavbarButton
                  variant="primary"
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-blue-500/25 transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow-md hover:shadow-blue-500/30"
                >
                  Sign up
                </NavbarButton>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              <Link href="/dashboard">
                <NavbarButton
                  variant="primary"
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-blue-500/25 transition-all hover:from-blue-700 hover:to-indigo-700"
                >
                  Dashboard
                </NavbarButton>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav className="border-b border-neutral-200/60 bg-white/80 backdrop-blur-xl dark:border-neutral-800/60 dark:bg-neutral-950/80">
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
            className="gap-1.5 border border-neutral-200/60 bg-white/95 p-4 shadow-xl backdrop-blur-xl dark:border-neutral-800/60 dark:bg-neutral-950/95"
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative w-full rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-blue-600 dark:text-neutral-200 dark:hover:bg-neutral-800/80 dark:hover:text-blue-400"
              >
                <span className="block">{item.name}</span>
              </a>
            ))}
            <div className="mt-3 flex w-full flex-col gap-2.5 border-t border-neutral-200/60 pt-3 dark:border-neutral-800/60">
              <SignedOut>
                <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                  <NavbarButton
                    onClick={() => setIsMobileMenuOpen(false)}
                    variant="secondary"
                    className="w-full rounded-lg border border-neutral-200 py-2.5 text-sm font-medium dark:border-neutral-800"
                  >
                    Login
                  </NavbarButton>
                </SignInButton>
                <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
                  <NavbarButton
                    onClick={() => setIsMobileMenuOpen(false)}
                    variant="primary"
                    className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-500/25"
                  >
                    Sign up
                  </NavbarButton>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full"
                >
                  <NavbarButton
                    variant="primary"
                    className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-500/25"
                  >
                    Dashboard
                  </NavbarButton>
                </Link>
              </SignedIn>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}
