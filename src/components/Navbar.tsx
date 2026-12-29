"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, ChevronDown } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useQuotes } from "@/context/QuotesContext";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import { Switch } from "@/components/ui/switch";

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { userId, roles } = useQuotes();
  const profileMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const isProfileSection =
    pathname === "/user/profile" || pathname.startsWith("/user/quotes/");

  function handleNavigationClick() {
    window.dispatchEvent(new Event("clear-page-search"));
  }

  const profileLinks = [
    { href: "/user/profile", label: "My Profile" },
    { href: "/user/quotes/created", label: "My Quotes" },
    { href: "/user/quotes/liked", label: "Liked Quotes" },
    { href: "/user/quotes/new", label: "Create New Quote" },
  ];

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        profileMenuRef.current.open = false;
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    // Close the dropdown whenever the current page changes.
    if (profileMenuRef.current) {
      profileMenuRef.current.open = false;
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [pathname]);

  return (
    <nav className="w-full border-b bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4">
        <Link
          href="/"
          onClick={handleNavigationClick}
          className="text-xl font-bold tracking-tight text-foreground"
        >
          Random Quotes
        </Link>

        <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end sm:gap-3">
          <div className="flex items-center gap-1">
            <NavigationMenu>
              <NavigationMenuList className="flex-wrap gap-1">
                <NavigationMenuItem>
                  <NavigationMenuLink
                    render={<Link href="/" />}
                    onClick={handleNavigationClick}
                    active={pathname === "/"}
                    aria-current={pathname === "/" ? "page" : undefined}
                  >
                    Home
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {userId && roles.includes("Admin") && (
                  <NavigationMenuItem>
                    <NavigationMenuLink
                      render={<Link href="/admin" />}
                      onClick={handleNavigationClick}
                      active={pathname === "/admin"}
                      aria-current={pathname === "/admin" ? "page" : undefined}
                    >
                      Admin
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )}

                {!userId && (
                  <>
                    <NavigationMenuItem>
                      <NavigationMenuLink
                        render={<Link href="/auth/login?screen_hint=signup" />}
                        onClick={handleNavigationClick}
                      >
                        Sign up
                      </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem>
                      <NavigationMenuLink
                        render={<Link href="/auth/login" />}
                        onClick={handleNavigationClick}
                      >
                        Login
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  </>
                )}
              </NavigationMenuList>
            </NavigationMenu>

            {userId && (
              <details ref={profileMenuRef} className="group relative">
                <summary
                  className={`flex h-9 cursor-pointer list-none items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs/relaxed font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 [&::-webkit-details-marker]:hidden ${
                    isProfileSection ? "bg-muted" : ""
                  }`}
                >
                  Profile
                  <ChevronDown className="size-3 transition-transform group-open:rotate-180" />
                </summary>

                <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-lg border bg-popover p-1.5 text-popover-foreground shadow-md">
                  {profileLinks.map((link) => {
                    const isActive =
                      pathname === link.href ||
                      (link.href === "/user/quotes/created" &&
                        pathname.startsWith("/user/quotes/edit/"));

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={handleNavigationClick}
                        aria-current={isActive ? "page" : undefined}
                        className={`block rounded-md px-3 py-2 text-xs/relaxed transition-colors hover:bg-muted ${
                          isActive ? "bg-muted font-medium" : ""
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}

                  <div className="my-1 border-t" />

                  <Link
                    href="/auth/logout"
                    onClick={handleNavigationClick}
                    className="block rounded-md px-3 py-2 text-xs/relaxed transition-colors hover:bg-muted"
                  >
                    Logout
                  </Link>
                </div>
              </details>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Sun className="size-4 text-muted-foreground" />

            <Switch
              checked={mounted && resolvedTheme === "dark"}
              onCheckedChange={(checked) =>
                setTheme(checked ? "dark" : "light")
              }
              aria-label="Toggle dark mode"
            />

            <Moon className="size-4 text-muted-foreground" />
          </div>
        </div>
      </div>
    </nav>
  );
}
