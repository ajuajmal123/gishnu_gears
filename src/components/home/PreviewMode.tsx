"use client";

import React, { createContext, useContext } from "react";

/**
 * True inside the hidden, server-rendered copy of the homepage sections.
 * Components use it to skip things that should only run when visible
 * (e.g. the Google Maps iframe, which browsers load even when display:none).
 */
const PreviewModeContext = createContext(false);

export function PreviewModeProvider({ children }: { children: React.ReactNode }) {
  return <PreviewModeContext.Provider value={true}>{children}</PreviewModeContext.Provider>;
}

export const useIsPreview = () => useContext(PreviewModeContext);
