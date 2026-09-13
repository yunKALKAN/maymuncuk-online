/**
 * Product topology — hosts named by the product spec, not invented APIs.
 *
 * Maymuncuk.online  = discovery + onboarding
 * speakandgopanel.info = operating workspace (external)
 * MIOS              = automation layer (not in this repo)
 * MucizeWORK        = ecosystem narrative brand
 * Speak and Go Ltd. = legal entity (footers, ownership, contact)
 *
 * PANEL_HANDOFF_URL is optional and server-only. When unset, the app must not
 * pretend a panel session was opened.
 */
export const PRODUCT_HOSTS = {
  gateway: "maymuncuk.online",
  panel: "speakandgopanel.info",
} as const;

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
