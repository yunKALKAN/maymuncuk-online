export type EcosystemLayer =
  | 'gate'
  | 'core'
  | 'panel'
  | 'ai'
  | 'voice'
  | 'infra'
  | 'commerce'
  | 'ethics'
  | 'asset';

export interface EcosystemLink {
  id: string;
  name: string;
  href: string;
  layer: EcosystemLayer;
  tag: string;
}

/** Tek kaynak: tüm repolar bu sırayı ve bu 14 domaini kullanır. */
export const ECOSYSTEM: EcosystemLink[] = [
  { id: 'maymuncuk', name: 'Maymuncuk', href: 'https://maymuncuk.online', layer: 'gate', tag: 'Kapı' },
  { id: 'mios', name: 'MIOS', href: 'https://mios.company', layer: 'core', tag: 'Çekirdek' },
  { id: 'mucizework', name: 'MucizeWORK', href: 'https://mucizework.com', layer: 'core', tag: 'Çatı' },
  { id: 'chatmios', name: 'ChatMIOS', href: 'https://chatmios.fun', layer: 'ai', tag: 'Sohbet' },
  { id: 'mucizegpt', name: 'MucizeGPT', href: 'https://mucizegpt.com.tr', layer: 'ai', tag: 'YZ' },
  { id: 'speakandgo', name: 'SpeakAndGo', href: 'https://speakandgo.com.tr', layer: 'voice', tag: 'Ses' },
  { id: 'web6xis', name: 'Web6XIS', href: 'https://web6xis.com', layer: 'infra', tag: 'Web3' },
  { id: 'mucizexis', name: 'MucizeXIS', href: 'https://mucizexis.com', layer: 'infra', tag: 'Zekâ' },
  { id: 'driverload', name: 'DriverLoad', href: 'https://driverload.com.tr', layer: 'commerce', tag: 'Sürücü' },
  { id: 'mucizexis-shop', name: 'MucizeXIS Shop', href: 'https://mucizexis.shop', layer: 'commerce', tag: 'Mağaza' },
  { id: 'dijitalparsel', name: 'DijitalParsel', href: 'https://dijitalparsel.com', layer: 'asset', tag: 'Varlık' },
  { id: 'eyz', name: 'EYZ', href: 'https://e-y-z.site', layer: 'ethics', tag: 'Etik' },
  { id: 'eyz-site', name: 'EYZ.site', href: 'https://eyz.site', layer: 'ethics', tag: 'Doğrulama' },
  { id: 'speakandgo-tv', name: 'SpeakAndGo.tv', href: 'https://speakandgo.tv', layer: 'voice', tag: 'Yayın' },
];
