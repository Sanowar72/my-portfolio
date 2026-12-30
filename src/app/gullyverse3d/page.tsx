import type { Metadata } from "next";
import StudioPage from "./StudioPage";

export const metadata: Metadata = {
  title: "Original Hindi animated comedy · GullyVerse3D",
  description: "Original Hindi 3D animated comedy, official channels and information about our private studio application.",
};

export default function HomePage() {
  return (
    <StudioPage current="Home">
      <section className="hero">
        <div>
          <p className="eyebrow">Independent animation studio</p>
          <h1>GullyVerse<span className="gold">3D</span>
          </h1>
          <p className="lead">Original Hindi comedy, animated in 3D. A chai stall, a familiar face, and one very inconvenient punchline.</p><a className="button" href="#channels">Watch on our channels <span aria-hidden="true">↓</span></a>
        </div>
        <div className="poster" aria-hidden="true"><span className="ticket">GULLY CINEMA &nbsp; / &nbsp; COMEDY</span><strong lang="hi">गली की<br />कॉमेडी<span>!</span></strong><span className="ticket bottom">ORIGINALS &nbsp; ✦ &nbsp; IN HINDI</span>
        </div>
      </section>
      <section id="channels">
        <p className="eyebrow">Where to watch</p>
        <h2>Official channels</h2>
        <div className="cards"><a href="https://www.youtube.com/channel/UCn-GGPTNyuTokuea8m1s2WQ"><small>01 / Watch</small><b>YouTube ↗</b>Shorts and episodes</a>
          <a href="https://www.instagram.com/gullyverse3d/"><small>02 / Watch</small><b>Instagram ↗</b>@gullyverse3d · Reels</a>
          <a href="https://www.facebook.com/1438719969334418/"><small>03 / Watch</small><b>Facebook ↗</b>GullyVerse 3D · Page</a>
        </div>
      </section>
      <section className="split">
        <div>
          <p className="eyebrow">Inside the studio</p>
          <h2>A private tool for one channel owner</h2>
          <p>The studio application prepares original videos, submits owner-authorized releases and checks their performance. Google access identifies the correct YouTube channel, enables uploads and lets the owner read video statistics and Analytics reports. We choose stories using original ideas and independent research we are permitted to use. Historical YouTube-derived rankings no longer guide those decisions. Facebook and Instagram use separate authorizations.</p>
          <p>This site explains the tool. Visitors cannot connect a Google account, upload a video or use the private application here.</p>
        </div>
        <aside id="contact">
          <h2>Contact</h2>
          <p>For general inquiries, website or application support, privacy questions, and data access or deletion requests, email <a href="mailto:gullyverse3d@gmail.com">gullyverse3d@gmail.com</a>. Please do not send passwords or tokens.</p><a href="/gullyverse3d/privacy#requests">Privacy and deletion requests →</a>
        </aside>
      </section>
    </StudioPage>
  );
}
