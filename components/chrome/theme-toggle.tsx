"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useSyncExternalStore, useTransition } from "react";

export type ThemeName = "light" | "dark" | "system";

export interface ThemeToggleProps {
  /** Optional callback fired after the theme changes (e.g. analytics) */
  onThemeChange?: (theme: ThemeName) => void;
}

// `false` on the server and while hydrating, `true` from then on.
const subscribeNever = () => () => {};
const useMounted = () =>
  useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );

export function ThemeToggle({ onThemeChange }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();
  const [isPending, startTransition] = useTransition();

  const currentTheme = mounted ? theme : "system";

  const getNextTheme = () => {
    switch (currentTheme) {
      case "system":
        return "light";
      case "light":
        return "dark";
      case "dark":
        return "system";
      default:
        return "system";
    }
  };

  const handleToggle = () => {
    const nextTheme = getNextTheme();

    // Use View Transitions API if available for smoother theme changes
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      (document as Document & { startViewTransition: (callback: () => void) => void }).startViewTransition(() => {
        startTransition(() => {
          setTheme(nextTheme);
          onThemeChange?.(nextTheme as ThemeName);
        });
      });
    } else {
      // Fallback to regular transition
      startTransition(() => {
        setTheme(nextTheme);
        onThemeChange?.(nextTheme as ThemeName);
      });
    }
  };

  const getThemeIcon = () => {
    switch (currentTheme) {
      case "system":
        return <Monitor className="h-4 w-4" aria-hidden="true" />;
      case "light":
        return <Sun className="h-4 w-4" aria-hidden="true" />;
      case "dark":
        return <Moon className="h-4 w-4" aria-hidden="true" />;
      default:
        return <Monitor className="h-4 w-4" aria-hidden="true" />;
    }
  };

  const getThemeLabel = () => {
    switch (currentTheme) {
      case "system":
        return "Switch to light theme";
      case "light":
        return "Switch to dark theme";
      case "dark":
        return "Switch to system theme";
      default:
        return "Toggle theme";
    }
  };

  // Avoid hydration mismatch by rendering a stable placeholder until mounted.
  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        aria-label="Toggle theme"
        className="touch-target opacity-0"
        disabled
      >
        <Monitor className="h-4 w-4" aria-hidden="true" />
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={getThemeLabel()}
      className="touch-target"
      onClick={handleToggle}
      disabled={isPending}
    >
      {getThemeIcon()}
    </Button>
  );
}
