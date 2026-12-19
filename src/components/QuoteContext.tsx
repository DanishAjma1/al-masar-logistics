"use client";

import React, { createContext, useContext, useState } from "react";

interface QuoteContextValue {
  isOpen: boolean;
  presetService: string;
  openQuote: (service?: string) => void;
  closeQuote: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetService, setPresetService] = useState("Corporate Office Relocation");

  const openQuote = (service?: string) => {
    if (service) setPresetService(service);
    setIsOpen(true);
  };

  return (
    <QuoteContext.Provider
      value={{
        isOpen,
        presetService,
        openQuote,
        closeQuote: () => setIsOpen(false),
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used within QuoteProvider");
  return ctx;
}
