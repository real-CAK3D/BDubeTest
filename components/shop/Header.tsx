import Link from "next/link";
import type { SiteSettings } from "@/lib/types";
import { resolveMenu } from "@/lib/site-structure";
import { NavLinks } from "./NavLinks";
import { Logo } from "./Logo";
import { SeasonBanner } from "./SeasonBanner";
import { activeSeason, seasonEmoji } from "@/lib/seasons";

export function Header({ s }: { s: SiteSettings }) {
  // a holiday banner takes the place of the usual announcement while it's on
  const season = activeSeason(s.seasons);
  return (
    <>
      {season ? <SeasonBanner season={season} emoji={seasonEmoji(season)} /> : s.announcement ? <div className="announce">{s.announcement}</div> : null}
            <header className="band band-top">
        <div className="band-inner band-brand">
          <Link href="/" className="brand">
            <Logo s={s} size={64} decorative />
            <span className="brand-name">{s.businessName}</span>
          </Link>
        </div>
      </header>
      <div className="band band-nav">
        <div className="band-inner">
          <NavLinks links={resolveMenu(s).filter((m) => m.top && !m.off).map((m) => ({ href: m.href, label: m.label }))} />
        </div>
      </div>
      {!s.storeOpen ? <div className="closed-note">{s.closedMessage}</div> : null}
    </>
  );
}
