import { cn } from "@/lib/utils";

type MarkVariant = "mark" | "hero";

const SRC: Record<MarkVariant, string> = {
  mark: "/logo-mark.jpg",
  hero: "/logo-hero.jpg",
};

export function BrandMark({
  className,
  size = 44,
  variant = "mark",
}: {
  className?: string;
  size?: number;
  variant?: MarkVariant;
}) {
  return (
    <img
      src={SRC[variant]}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={cn("inline-block shrink-0 rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function Wordmark({
  className,
  showTm = true,
  showDomain = true,
}: {
  className?: string;
  showTm?: boolean;
  showDomain?: boolean;
}) {
  return (
    <span className={cn("tracking-tight", className)}>
      Maymuncuk
      {showTm ? (
        <sup className="ml-0.5 text-[0.55em] font-semibold text-primary">™</sup>
      ) : null}
      {showDomain ? <span className="text-primary">.online</span> : null}
    </span>
  );
}
