import logoAsset from "@/assets/logo-principal.svg.asset.json";

type LogoProps = {
  className?: string;
  /** Inverted (for dark backgrounds) renders the logo in white/cyan */
  inverted?: boolean;
};

/**
 * Official IP Școala Profesională Nr. 6 logo (principal version).
 * Proportions and colors are never altered — the inverted variant only
 * remaps the dark navy ink to white, per the brand book.
 */
const Logo = ({ className = "h-10", inverted = false }: LogoProps) => (
  <img
    src={logoAsset.url}
    alt="IP Școala Profesională Nr. 6"
    className={`${className} w-auto ${inverted ? "brightness-0 invert" : ""}`}
    loading="eager"
    decoding="async"
  />
);

export default Logo;
