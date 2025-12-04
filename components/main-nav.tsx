"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { cva } from "class-variance-authority";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const customNavigationMenuTriggerStyle = cva(
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium hover:!bg-transparent hover:!text-current focus:!bg-transparent focus:!text-current data-[state=open]:hover:!bg-transparent data-[state=open]:text-current data-[state=open]:focus:!bg-transparent data-[state=open]:bg-transparent data-[active=true]:hover:!bg-transparent data-[active=true]:focus:!bg-transparent data-[active=true]:!bg-transparent data-[active=true]:!text-current disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 relative z-10 dark:hover:!bg-transparent"
);

export function MainNav() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [pillPosition, setPillPosition] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = (index: number, element: HTMLElement) => {
    const navRect = navRef.current?.getBoundingClientRect();
    const itemRect = element.getBoundingClientRect();

    if (navRect) {
      setHoveredItem(index);
      setPillPosition({
        left: itemRect.left - navRect.left,
        width: itemRect.width,
      });
    }
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  return (
    <div className="flex items-center justify-between w-full">
      {/* Left: Company Name */}
      <div className="flex items-center">
        <Link href="/" className="text-xl font-bold">
          <span className="text-primary">hr</span>pakketten
        </Link>
      </div>

      {/* Middle: Navigation */}
      <div className="flex-1 flex justify-center">
        <NavigationMenu viewport={false}>
          <div className="relative" ref={navRef}>
            {/* Animated Pill Background */}
            <div
              className={cn(
                "absolute top-1/2 -translate-y-1/2 bg-primary-accent-background rounded-full transition-all duration-500 ease-out",
                hoveredItem !== null ? "opacity-100" : "opacity-0"
              )}
              style={{
                left: pillPosition.left,
                width: pillPosition.width,
                height: "36px", // h-9 = 36px
                padding: "0 8px", // px-2 equivalent
              }}
            />

            <NavigationMenuList className="relative z-10">
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={customNavigationMenuTriggerStyle()}
                >
                  <Link
                    href="/"
                    onMouseEnter={(e) => handleMouseEnter(0, e.currentTarget)}
                    onMouseLeave={handleMouseLeave}
                  >
                    Home
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={customNavigationMenuTriggerStyle()}
                  onMouseEnter={(e) => handleMouseEnter(1, e.currentTarget)}
                  onMouseLeave={handleMouseLeave}
                >
                  HR Pakketten
                </NavigationMenuTrigger>
                <NavigationMenuContent className="left-0!">
                  <ul className="flex flex-col w-[200px] p-2">
                    <li>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/pakketten/basis"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Basis Pakket
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/pakketten/premium"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Premium Pakket
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/pakketten/standaard"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Standard Pakket
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={customNavigationMenuTriggerStyle()}
                  onMouseEnter={(e) => handleMouseEnter(2, e.currentTarget)}
                  onMouseLeave={handleMouseLeave}
                >
                  Diensten
                </NavigationMenuTrigger>
                <NavigationMenuContent className="left-0!">
                  <ul className="flex flex-col w-[200px] p-2">
                    <li>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/diensten/recruitment"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Recruitment
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/diensten/opleiding"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Opleiding
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/diensten/advies"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          HR Advies
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={customNavigationMenuTriggerStyle()}
                >
                  <Link
                    href="/over-ons"
                    onMouseEnter={(e) => handleMouseEnter(3, e.currentTarget)}
                    onMouseLeave={handleMouseLeave}
                  >
                    Over Ons
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={customNavigationMenuTriggerStyle()}
                >
                  <Link
                    href="/contact"
                    onMouseEnter={(e) => handleMouseEnter(4, e.currentTarget)}
                    onMouseLeave={handleMouseLeave}
                  >
                    Contact
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </div>
        </NavigationMenu>
      </div>

      {/* Right: Theme Toggle and Login Button */}
      <div className="flex items-center gap-2">
        <ThemeToggle />

        <Button className="rounded-full px-6 py-2">Login</Button>
      </div>
    </div>
  );
}
