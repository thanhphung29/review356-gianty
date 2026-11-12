'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

type TermsState = { open: boolean; setOpen: (open: boolean) => void };

const TermsContext = createContext<TermsState | null>(null);

/** Shares the Terms of Service modal state between the footer link and the modal. */
export function TermsProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <TermsContext.Provider value={{ open, setOpen }}>{children}</TermsContext.Provider>;
}

export function useTerms() {
  const ctx = useContext(TermsContext);
  if (!ctx) throw new Error('useTerms must be used inside <TermsProvider>');
  return ctx;
}
