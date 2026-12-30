import type { ReactNode } from "react";
import "./studio.css";

export default function StudioPage({ current, children }: {
  current: "Home" | "Privacy" | "Terms";
  children: ReactNode;
}) {
  return (
    <div className="gv3d-site" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <div className="wrap bar"><a className="brand" aria-label="GullyVerse3D home" href="/gullyverse3d"><span className="reel" aria-hidden="true">GV</span> GullyVerse<span className="gold">3D</span></a>
          <nav aria-label="Main navigation"><a href="/gullyverse3d" aria-current={current === "Home" ? "page" : undefined}>Home</a>
            <a href="/gullyverse3d/privacy" aria-current={current === "Privacy" ? "page" : undefined}>Privacy</a>
            <a href="/gullyverse3d/terms" aria-current={current === "Terms" ? "page" : undefined}>Terms</a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="wrap">{children}</main>
      <footer>
        <div className="wrap foot"><span>GullyVerse3D <span className="dot">/</span> Hindi comedy studio</span>
          <div><a href="/gullyverse3d/privacy">Privacy policy</a> · <a href="/gullyverse3d/terms">Terms of service</a> · <a href="#top">Top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
