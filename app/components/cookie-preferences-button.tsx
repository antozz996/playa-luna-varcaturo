"use client";

import { clearConsent } from "../lib/consent";

export function CookiePreferencesButton({ locale = "it", compact = false }: { locale?: "it" | "en"; compact?: boolean }) {
  const reopenPreferences = () => {
    clearConsent();
    window.location.reload();
  };

  const label = compact
    ? locale === "en" ? "Cookie preferences" : "Preferenze cookie"
    : locale === "en" ? "Review cookie preferences" : "Rivedi le preferenze cookie";

  return (
    <button className={compact ? "footer-link-button" : "pill-button"} type="button" onClick={reopenPreferences}>
      {label}
    </button>
  );
}
