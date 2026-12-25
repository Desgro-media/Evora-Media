export type AnalyticsEvent = "whatsapp_click" | "form_start" | "brief_submitted" | "brief_copied" | "brief_downloaded";

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: Record<string, string>) => void;
  }
}

/** Sends an event when NEXT_PUBLIC_GA_ID is set, otherwise does nothing. Never pass personal details. */
export function track(event: AnalyticsEvent, params?: Record<string, string>) {
  window.gtag?.("event", event, params);
}
