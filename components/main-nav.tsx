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
import ShinyButton from "./button-cta";

const customNavigationMenuTriggerStyle = cva(
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium hover:!bg-transparent hover:!text-foreground-hover focus:!bg-transparent focus:!text-current data-[state=open]:hover:!bg-transparent data-[state=open]:text-current data-[state=open]:focus:!bg-transparent data-[state=open]:bg-transparent data-[active=true]:hover:!bg-transparent data-[active=true]:focus:!bg-transparent data-[active=true]:!bg-transparent data-[active=true]:!text-current disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 relative z-10 dark:hover:!bg-transparent"
);

export function MainNav({
  enableShinyAnimation = false,
}: {
  enableShinyAnimation?: boolean;
}) {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [pillPosition, setPillPosition] = useState({ left: 0, width: 0 });
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [isMouseInNav, setIsMouseInNav] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string>("");
  const navRef = useRef<HTMLDivElement>(null);

  const showPill = hoveredItem !== null || openSubmenu !== "";
  const isActiveIndex = (index: number) => {
    if (hoveredItem === index) return true;
    if (openSubmenu === "packages" && index === 1) return true;
    if (openSubmenu === "services" && index === 2) return true;
    return false;
  };
  const getTriggerClass = (index: number) =>
    cn(
      customNavigationMenuTriggerStyle(),
      isActiveIndex(index) ? "text-foreground-hover!" : ""
    );

  const handleNavMouseEnter = () => {
    setIsMouseInNav(true);
  };

  const handleNavMouseLeave = () => {
    setIsMouseInNav(false);
    // Only clear when no submenu is open
    if (openSubmenu === "") {
      setHoveredItem(null);
      setShouldAnimate(false);
    }
  };

  const handleMouseEnter = (index: number, element: HTMLElement) => {
    const navRect = navRef.current?.getBoundingClientRect();
    const itemRect = element.getBoundingClientRect();

    if (navRect) {
      // Only animate if mouse is within nav area AND we're moving between items
      setShouldAnimate(isMouseInNav && hoveredItem !== null);
      setHoveredItem(index);
      setPillPosition({
        left: itemRect.left - navRect.left,
        width: itemRect.width,
      });
    }
  };

  const handleMouseLeave = () => {
    // Don't clear hoveredItem here, let nav container handle it
  };

  const handleMenuValueChange = (value: string) => {
    setOpenSubmenu(value);
    // Sync hovered index with open submenu
    if (value === "packages") setHoveredItem(1);
    else if (value === "services") setHoveredItem(2);
    else if (value === "" && !isMouseInNav) {
      setHoveredItem(null);
      setShouldAnimate(false);
    }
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
        <NavigationMenu
          viewport={false}
          value={openSubmenu}
          onValueChange={handleMenuValueChange}
        >
          <div
            className="relative"
            ref={navRef}
            onMouseEnter={handleNavMouseEnter}
            onMouseLeave={handleNavMouseLeave}
          >
            {/* Animated Pill Background */}
            <div
              className={cn(
                "absolute top-1/2 -translate-y-1/2 bg-primary-accent-background/50 backdrop-blur-sm rounded-full ease-out",
                showPill ? "opacity-100" : "opacity-0",
                shouldAnimate
                  ? "transition-all duration-400"
                  : "transition-opacity duration-400"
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
                <NavigationMenuLink asChild className={getTriggerClass(0)}>
                  <Link
                    href="/"
                    onMouseEnter={(e) => handleMouseEnter(0, e.currentTarget)}
                    onMouseLeave={handleMouseLeave}
                  >
                    Home
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem value="packages">
                <NavigationMenuTrigger
                  className={getTriggerClass(1)}
                  onMouseEnter={(e) => handleMouseEnter(1, e.currentTarget)}
                  onMouseLeave={handleMouseLeave}
                >
                  HR Pakketten
                </NavigationMenuTrigger>
                <NavigationMenuContent className="left-0! bg-foreground/90! dark:bg-black/90! backdrop-blur-sm!">
                  <ul className="flex flex-col w-[200px] p-2">
                    <li>
                      <NavigationMenuLink asChild className="font-medium">
                        <Link
                          href="/pakketten/basis"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors text-foreground-hover hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Basis Pakket
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild className="font-medium">
                        <Link
                          href="/pakketten/premium"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors text-foreground-hover hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Premium Pakket
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild className="font-medium">
                        <Link
                          href="/pakketten/standaard"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors text-foreground-hover hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Standard Pakket
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="services">
                <NavigationMenuTrigger
                  className={getTriggerClass(2)}
                  onMouseEnter={(e) => handleMouseEnter(2, e.currentTarget)}
                  onMouseLeave={handleMouseLeave}
                >
                  Diensten
                </NavigationMenuTrigger>
                <NavigationMenuContent className="left-0! bg-foreground/90! backdrop-blur-sm">
                  <ul className="flex flex-col w-[200px] p-2">
                    <li>
                      <NavigationMenuLink asChild className="font-medium">
                        <Link
                          href="/diensten/recruitment"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors text-foreground-hover hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Recruitment
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild className="font-medium">
                        <Link
                          href="/diensten/opleiding"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors text-foreground-hover hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          Opleiding
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild className="font-medium">
                        <Link
                          href="/diensten/advies"
                          className="block select-none rounded-md px-3 py-2 text-sm leading-none no-underline outline-none transition-colors text-foreground-hover hover:bg-primary-accent-background hover:text-primary-accent-foreground focus:bg-primary-accent-background focus:text-primary-accent-foreground dark:hover:bg-primary-accent-background dark:hover:text-primary-accent-foreground dark:focus:bg-primary-accent-background dark:focus:text-primary-accent-foreground"
                        >
                          HR Advies
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={getTriggerClass(3)}>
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
                <NavigationMenuLink asChild className={getTriggerClass(4)}>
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
        {/* <ThemeToggle /> */}

        <ShinyButton enableAnimation={false} text="Login" />
      </div>
    </div>
  );
}
