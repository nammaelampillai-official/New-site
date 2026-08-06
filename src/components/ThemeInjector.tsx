"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

interface ThemeCustomization {
  primaryColor?: string;
  primaryDarkColor?: string;
  lightBgColor?: string;
  darkBgColor?: string;
  textColor?: string;
  darkTextColor?: string;
  customPageColors?: Record<string, { primary?: string; bg?: string }>;
}

export function ThemeInjector() {
  const pathname = usePathname();

  useEffect(() => {
    fetch("/api/db?type=settings")
      .then((res) => res.json())
      .then((data) => {
        const theme: ThemeCustomization = data?.themeCustomization || {};
        const root = document.documentElement;

        // Apply primary color
        if (theme.primaryColor) {
          root.style.setProperty("--primary", theme.primaryColor);
        }
        if (theme.primaryDarkColor) {
          root.style.setProperty("--primary-dark", theme.primaryDarkColor);
        }

        // Apply background overrides if configured
        if (theme.lightBgColor && !root.classList.contains("dark")) {
          root.style.setProperty("--background", theme.lightBgColor);
        }
        if (theme.darkBgColor && root.classList.contains("dark")) {
          root.style.setProperty("--background", theme.darkBgColor);
        }

        // Apply text color overrides if configured
        if (theme.textColor && !root.classList.contains("dark")) {
          root.style.setProperty("--foreground", theme.textColor);
        }
        if (theme.darkTextColor && root.classList.contains("dark")) {
          root.style.setProperty("--foreground", theme.darkTextColor);
        }

        // Page-specific color override check
        if (theme.customPageColors && pathname) {
          const currentPath = pathname.replace(/^\//, "") || "home";
          const pageTheme = theme.customPageColors[currentPath] || theme.customPageColors[`/${currentPath}`];
          if (pageTheme) {
            if (pageTheme.primary) {
              root.style.setProperty("--primary", pageTheme.primary);
            }
            if (pageTheme.bg) {
              root.style.setProperty("--background", pageTheme.bg);
            }
          }
        }
      })
      .catch((err) => console.error("ThemeInjector error:", err));
  }, [pathname]);

  return null;
}
