const LINKS = [
  { id: 'maymuncuk', href: 'https://maymuncuk.online', label: 'Maymuncuk' },
  { id: 'mios', href: 'https://mios.company', label: 'MIOS' },
  { id: 'mucizework', href: 'https://mucizework.com', label: 'MucizeWORK' },
  { id: 'chatmios', href: 'https://chatmios.fun', label: 'ChatMIOS' },
  { id: 'mucizegpt', href: 'https://mucizegpt.com.tr', label: 'MucizeGPT' },
  { id: 'speakandgo', href: 'https://speakandgo.com.tr', label: 'SpeakAndGo' },
  { id: 'web6xis', href: 'https://web6xis.com', label: 'Web6XIS' },
  { id: 'mucizexis', href: 'https://mucizexis.com', label: 'MucizeXIS' },
  { id: 'driverload', href: 'https://driverload.com.tr', label: 'DriverLoad' },
  { id: 'mucizexis-shop', href: 'https://mucizexis.shop', label: 'MucizeXIS Shop' },
  { id: 'dijitalparsel', href: 'https://dijitalparsel.com', label: 'DijitalParsel' },
  { id: 'eyz', href: 'https://e-y-z.site', label: 'EYZ' },
  { id: 'eyz-site', href: 'https://eyz.site', label: 'EYZ.site' },
  { id: 'speakandgo-tv', href: 'https://speakandgo.tv', label: 'SpeakAndGo.tv' },
];

export function EcosystemBar() {
  return (
    <div className="w-full border-b border-white/10 bg-[#020914] px-4 py-1.5 flex items-center gap-3 overflow-x-auto">
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-400 shrink-0">Ekosistem</span>
      {LINKS.map((l) => (
        <a key={l.id} href={l.href} target="_blank" rel="noopener" title={l.label} className="text-[10px] font-medium uppercase tracking-wide text-white/50 hover:text-white whitespace-nowrap">
          {l.label}
        </a>
      ))}
    </div>
  );
}
