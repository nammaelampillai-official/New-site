"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type CurrencyType = "INR" | "USD" | "EUR" | "GBP" | "AED" | "CAD" | "AUD" | "SGD";

export interface Currency {
  code: CurrencyType;
  symbol: string;
  rate: number; // 1 INR equals how much of this currency
  label: string;
}

export const CURRENCIES: Record<CurrencyType, Currency> = {
  INR: { code: "INR", symbol: "₹", rate: 1, label: "INR (₹)" },
  USD: { code: "USD", symbol: "$", rate: 0.012, label: "USD ($)" },
  EUR: { code: "EUR", symbol: "€", rate: 0.011, label: "EUR (€)" },
  GBP: { code: "GBP", symbol: "£", rate: 0.0096, label: "GBP (£)" },
  AED: { code: "AED", symbol: "د.إ", rate: 0.044, label: "AED (د.إ)" },
  CAD: { code: "CAD", symbol: "C$", rate: 0.016, label: "CAD (C$)" },
  AUD: { code: "AUD", symbol: "A$", rate: 0.018, label: "AUD (A$)" },
  SGD: { code: "SGD", symbol: "S$", rate: 0.016, label: "SGD (S$)" },
};

interface CurrencyContextProps {
  currency: Currency;
  setCurrency: (code: CurrencyType) => void;
  formatPrice: (priceInINR: number) => string;
  convertPrice: (priceInINR: number) => number;
}

const CurrencyContext = createContext<CurrencyContextProps | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [activeCode, setActiveCode] = useState<CurrencyType>("INR");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("preferred_currency") as CurrencyType;
    if (saved && CURRENCIES[saved]) {
      setActiveCode(saved);
    }
  }, []);

  const changeCurrency = (code: CurrencyType) => {
    if (CURRENCIES[code]) {
      setActiveCode(code);
      localStorage.setItem("preferred_currency", code);
    }
  };

  const activeCurrency = CURRENCIES[activeCode];

  // Helper to convert price from INR to active currency
  const convertPrice = (priceInINR: number): number => {
    return priceInINR * activeCurrency.rate;
  };

  // Helper to format price with active symbol
  const formatPrice = (priceInINR: number): string => {
    const converted = convertPrice(priceInINR);
    
    // For INR, format as whole numbers with Indian grouping. 
    // For others, keep clean whole numbers or standard layout.
    if (activeCode === "INR") {
      return `${activeCurrency.symbol}${Math.round(converted).toLocaleString("en-IN")}`;
    }
    
    // Other currencies, standard international clean rounding
    return `${activeCurrency.symbol}${Math.round(converted).toLocaleString("en-US")}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency: activeCurrency,
        setCurrency: changeCurrency,
        formatPrice,
        convertPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
