const LINKS = [
  { href: "https://maymuncuk.online", label: "Maymuncuk" },
  { href: "https://mios.company", label: "MIOS" },
  { href: "https://mucizework.com", label: "MucizeWORK" },
  { href: "https://web6xis.com", label: "Web6XIS" },
  { href: "https://mucizegpt.com.tr", label: "MucizeGPT" },
  { href: "https://speakandgo.com.tr", label: "SpeakAndGo" },
  { href: "https://driverload.com.tr", label: "DriverLoad" },
  { href: "https://chatmios.fun", label: "ChatMIOS" },
];

export function EcosystemBar() {
  return (
    <div className="w-full border-b border-white/10 bg-[#020914] px-4 py-1.5 flex items-center gap-3 overflow-x-auto">
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-400 shrink-0">Ekosistem</span>
      {LINKS.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener" title={l.label} className="text-[10px] font-medium uppercase tracking-wide text-white/50 hover:text-white whitespace-nowrap">
          {l.label}
        </a>
      ))}
    </div>
  );
}
