import type { Metadata } from "next";
import StudioPage from "../StudioPage";

export const metadata: Metadata = {
  title: "Privacy policy preview · GullyVerse3D",
  description: "How the website and private studio application handle information, including Google and YouTube data.",
};

export default function PrivacyPage() {
  return (
    <StudioPage current="Privacy">
      <article className="legal">
        <p className="eyebrow">Studio information / Local draft</p>
        <h1>Privacy policy</h1>
        <p className="lead">Watching our comedy does not authorize our studio to access your Google account. Only the channel owner uses the private application.</p>
        <p className="notice">Local review copy. No effective date has been set. The backup inventory and research-policy review must be completed before publication.</p>
        <h2>Visiting this website</h2>
        <p>These static pages have no login, forms, advertising scripts, analytics trackers or embedded players. The site code does not set cookies or use browser storage. Following a channel link takes you to a separate platform with its own privacy practices. A future web host may process IP addresses and request logs to deliver and secure the site; its identity and logging practices will be disclosed before launch.</p>
        <h2>What the owner authorizes</h2>
        <p>The application uses YouTube API Services. The two Google grants request only the following scopes (each begins with <code>https://www.googleapis.com/auth/</code>):</p>
        <ul>
          <li><code>youtube.upload</code> — submit the owner’s original media and its publication details to YouTube.</li>
          <li><code>youtube.readonly</code> — identify the channel, verify uploads, read video statistics and access public video research. Both grants use it.</li>
          <li><code>yt-analytics.readonly</code> — read aggregate reports for the owner’s channel and videos.</li>
        </ul>
        <p>Publishing can send the video, title, description, tags, audience and synthetic-media settings, and a thumbnail where applicable. A separate test flow uses private uploads. Analytics checks collect video IDs and links, observation times, views, likes, comment counts, and available watch-time, engagement and subscriber statistics. The collector does not request individual viewer identities, subscriber lists or comment text.</p>
        <h2>Research, secondary use and sharing</h2>
        <p>Public YouTube research includes video and channel statistics, publication times, durations and topics for videos outside our channel. The tool can rank topics using views and video age. That ranking can influence original scripts used across YouTube, Instagram and Facebook. Local reports can also calculate totals and peer comparisons. The studio is reviewing whether these derived uses may continue under YouTube’s policies.</p>
        <p>Owner-approved media and destination-specific captions can be sent to Meta. The inspected publishing flows do not send Google tokens, raw YouTube research records or YouTube Analytics reports to Meta. The studio uses a local writing model, and may consult a separate public Google Trends feed. Publishing to another platform makes the authorized post available according to that platform’s settings.</p>
        <h2>Storage, protection and retention</h2>
        <p>The application stores Google access and refresh tokens in owner-only files on the studio Mac, outside its source repository. File permissions restrict access; they are not a claim of encryption. Local databases and files also hold upload reservations, channel and video IDs, processing results, aggregate measurements, reports and authorization-health records. Resumable upload references are sensitive and stored separately.</p>
        <p>Some research observations are pruned after 29 days when the research cleanup runs. This does not cover every database, release export, report or project note. Other records can persist until separately reviewed and removed. External backup, sync and export retention has not been fully verified. Disconnecting Google does not itself erase local copies or remove published videos.</p>
        <h2>Google API data and Limited Use</h2>
        <p>The <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including its Limited Use requirements where applicable, governs use and transfer of information received from Google APIs, including applicable derived data. The studio does not use those data to serve ads on this site. Disclosure is not permission for a secondary use. The review of retention, deletion and derived research described above is a prerequisite to releasing this policy.</p>
        <p>See the <a href="https://policies.google.com/privacy">Google Privacy Policy</a> and <a href="https://developers.google.com/youtube/terms/developer-policies">YouTube API Services Developer Policies</a>.</p>
        <h2 id="requests">Revoke access or request deletion</h2>
        <p>The owner can remove the app from <a href="https://myaccount.google.com/connections">Google Account connections</a>. To request local deletion, contact the studio with the channel or video link, the records concerned and a way to reply. Do not send tokens, passwords or identity documents, or post requests in public comments.</p>
        <p>For general inquiries, website or application support, privacy questions, and data access or deletion requests, email <a href="mailto:gullyverse3d@gmail.com">gullyverse3d@gmail.com</a>. Please do not send passwords or tokens.</p>
        <p>Proposed handling: verify the request with the owner, stop recollection, locate matching records and exports, remove the applicable data and confirm the outcome, including any unresolved backup copies. Local data removal is separate from deleting a video from a platform.</p>
      </article>
    </StudioPage>
  );
}
