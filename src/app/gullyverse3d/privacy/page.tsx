import type { Metadata } from "next";
import PolicyEffectiveDate from "../PolicyEffectiveDate";
import StudioPage from "../StudioPage";

export const metadata: Metadata = {
  title: "Privacy policy · GullyVerse3D",
  description:
    "How the website and private studio application handle information, including Google and YouTube data.",
};

export default function PrivacyPage() {
  return (
    <StudioPage current="Privacy">
      <article className="legal">
        <p className="eyebrow">Studio information</p>
        <h1>Privacy policy</h1>
        <p className="lead">
          Watching our comedy does not authorize our studio to access your
          Google account. Only the channel owner uses the private application.
        </p>
        <PolicyEffectiveDate />
        <h2>Visiting this website</h2>
        <p>
          These static pages have no login, forms, advertising scripts,
          analytics trackers or embedded players. The site code does not set
          cookies or use browser storage. Following a channel link takes you to
          a separate platform with its own privacy practices. Render hosts this
          website. It receives connection details such as your IP address and
          may log requests to deliver and secure the pages.
        </p>
        <p>
          The shared portfolio layout loads a stylesheet from Google Fonts. Your
          browser connects to fonts.googleapis.com and may download font files
          from fonts.gstatic.com. Google receives your IP address and the
          request headers your browser sends. This connection does not give the
          studio access to your Google account.
        </p>
        <h2>What the owner authorizes</h2>
        <p>
          The application uses YouTube API Services. The two Google grants
          request only the following scopes (each begins with{" "}
          <code>https://www.googleapis.com/auth/</code>):
        </p>
        <ul>
          <li>
            <code>youtube.upload</code> — submit the owner’s original media and
            its publication details to YouTube.
          </li>
          <li>
            <code>youtube.readonly</code> — identify the channel, verify
            uploads, read video statistics and access public video data. Both
            grants use it.
          </li>
          <li>
            <code>yt-analytics.readonly</code> — read aggregate reports for the
            owner’s channel and videos.
          </li>
        </ul>
        <p>
          Publishing can send the video, title, description, tags, audience and
          synthetic-media settings, and a thumbnail where applicable. A separate
          test flow uses private uploads. Analytics checks collect video IDs and
          links, observation times, views, likes, comment counts, and available
          watch-time, engagement and subscriber statistics. The collector does
          not request individual viewer identities, subscriber lists or comment
          text.
        </p>
        <h2>Research, secondary use and sharing</h2>
        <p>
          Earlier research used public video and channel statistics, publication
          times, durations and topics. The studio ranked topics using views and
          video age and produced reports comparing videos. Any retained
          YouTube-derived rankings are historical records. We no longer use them
          to choose topics or write scripts for YouTube, Instagram or Facebook.
          Current editorial decisions use original story ideas and independent
          research whose terms permit that use.
        </p>
        <p>
          Owner-approved media and destination-specific captions can be sent to
          Meta. The inspected publishing flows do not send Google tokens, raw
          YouTube research records or YouTube Analytics reports to Meta. The
          studio uses a local writing model, and may consult a separate public
          Google Trends feed. Publishing to another platform makes the
          authorized post available according to that platform’s settings.
        </p>
        <h2>Storage, protection and retention</h2>
        <p>
          The application stores Google access and refresh tokens in owner-only
          files on the studio Mac, outside its source repository. File
          permissions restrict access; they are not a claim of encryption. Local
          databases and files also hold upload reservations, channel and video
          IDs, processing results, aggregate measurements, reports and
          authorization-health records. Resumable upload references are
          sensitive and stored separately.
        </p>
        <p>
          Some research observations are pruned after 29 days when the research
          cleanup runs. This does not cover every database, release export,
          report or project note. Other records can persist until separately
          reviewed and removed. The owner reports no external backups, cloud
          sync, manual analytics exports or shared project copies. The studio’s
          local review identified automated reports and archives, which are
          included in its retention and deletion procedure. Disconnecting Google
          does not itself erase local copies or remove published videos.
        </p>
        <h2>Google API data and Limited Use</h2>
        <p>
          The{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </a>
          , including its Limited Use requirements where applicable, governs use
          and transfer of information received from Google APIs, including
          applicable derived data. The studio does not use those data to serve
          ads on this site. Keeping a historical record does not grant
          permission to reuse it.
        </p>
        <p>
          See the{" "}
          <a href="https://policies.google.com/privacy">
            Google Privacy Policy
          </a>{" "}
          and{" "}
          <a href="https://developers.google.com/youtube/terms/developer-policies">
            YouTube API Services Developer Policies
          </a>
          .
        </p>
        <h2 id="requests">Revoke access or request deletion</h2>
        <p>
          The owner can remove the app from{" "}
          <a href="https://myaccount.google.com/connections">
            Google Account connections
          </a>
          . To request local deletion, contact the studio with the channel or
          video link, the records concerned and a way to reply. Do not send
          tokens, passwords or identity documents, or post requests in public
          comments.
        </p>
        <p>
          For general inquiries, website or application support, privacy
          questions, and data access or deletion requests, email{" "}
          <a href="mailto:gullyverse3d@gmail.com">gullyverse3d@gmail.com</a>.
          Please do not send passwords or tokens.
        </p>
        <p>
          Deletion requests are handled by the studio owner, not by this
          website. The owner may need to verify the request and identify
          matching local records and exports. You can ask the owner to confirm
          what was removed and whether any backup or synced copies remain. Local
          data removal is separate from deleting a video from a platform.
        </p>
      </article>
    </StudioPage>
  );
}
