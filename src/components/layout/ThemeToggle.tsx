"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return (
      document.documentElement.getAttribute("data-theme") === "dark" ||
      window.localStorage.getItem("almasar-theme") === "dark"
    );
  });

  const handleToggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    window.localStorage.setItem("almasar-theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={dark ? "Switch to Light Theme" : "Switch to Dark Theme"}
      title={dark ? "Switch to Light Theme" : "Switch to Dark Theme"}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F8FAFC]/20 bg-transparent text-[#F8FAFC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
    >
      {dark ? <Sun className="h-4 w-4 text-[#F59E0B]" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
