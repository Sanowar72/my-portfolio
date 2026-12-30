import type { Metadata } from "next";
import StudioPage from "../StudioPage";

export const metadata: Metadata = {
  title: "Terms of service preview · GullyVerse3D",
  description: "Terms for the GullyVerse3D information site and owner-only publishing application.",
};

export default function TermsPage() {
  return (
    <StudioPage current="Terms">
      <article className="legal">
        <p className="eyebrow">Studio information / Local draft</p>
        <h1>Terms of service</h1>
        <p className="lead">This site introduces GullyVerse3D, an independent Hindi animated comedy studio. It is not a public publishing service.</p>
        <p className="notice">Local review copy. No effective date has been set.</p>
        <h2>Who can use the application?</h2>
        <p>Anyone can read these pages. The private automation tool is for the owner to manage the studio’s authorized channels. Visiting the site does not grant access to that tool, authorize a transfer of data, or give permission to publish on anyone’s behalf.</p>
        <h2>Videos and platform services</h2>
        <p>Official channel links take you to services operated by others. The studio uses YouTube API Services. By using the application’s YouTube features you agree to the <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>. The owner is responsible for rights, disclosures, audience settings and authorization for each release. A link to our work is not a license to redistribute the videos.</p>
        <h2>What the tool can and cannot promise</h2>
        <p>Platform permissions, processing times, outages, quotas and safety reviews can delay or block a release. Analytics can be unavailable, revised or delayed; an unavailable measurement is not zero. No publication time, audience size or earnings are guaranteed. Nothing on this site enables automatic publishing.</p>
        <h2>Privacy and contact</h2>
        <p>Read the <a href="/gullyverse3d/privacy">privacy policy</a> for the information the application uses and how to request deletion.</p>
        <p>For general inquiries, website or application support, privacy questions, and data access or deletion requests, email <a href="mailto:gullyverse3d@gmail.com">gullyverse3d@gmail.com</a>. Please do not send passwords or tokens.</p>
      </article>
    </StudioPage>
  );
}
