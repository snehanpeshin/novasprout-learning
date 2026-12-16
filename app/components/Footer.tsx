import { legalOperator, legalAddress } from "../lib/uk-market";
import { ClipboardList, Facebook, Instagram, Mail, Phone } from "lucide-react";
import { contactEmail, contactPhone, contactPhoneHref, intakeFormUrl, subjectTracks } from "../site-data";

const appStoreUrl = "https://apps.apple.com/gb/app/novasprout-ai-tutor/id6793519745";

export default function Footer() {
  return (
    <footer className="ns-footer">
      <div className="ns-footer-grid">
        <div className="ns-footer-brand">
          <a className="ns-brand ns-brand-light" href="/" aria-label="NovaSprout Learning home">
            <img src="/novasprout-logo.png" alt="" width="48" height="48" />
            <span>NovaSprout <em>Learning</em></span>
          </a>
          <p>AI-guided explanations, thoughtful practice, and feedback. Human tutoring when you want extra support.</p>
          <div className="ns-social-links">
            <a href="https://www.facebook.com/profile.php?id=61591516287177" target="_blank" rel="noreferrer" aria-label="NovaSprout Learning on Facebook"><Facebook aria-hidden="true" /></a>
            <a href="https://www.instagram.com/novasprout.learning/" target="_blank" rel="noreferrer" aria-label="NovaSprout Learning on Instagram"><Instagram aria-hidden="true" /></a>
          </div>
        </div>

        <div>
          <h2>AI learning</h2>
          <a href="/library">My learning</a><a href="/ai-lesson-generator">Open AI Tutor</a>
          <a href="/ai-lesson-generator?sample=1#generator">Explore the free sample</a>
          {subjectTracks.map((subject) => <a key={subject.slug} href={`/${subject.slug}`}>{subject.navTitle}</a>)}
          <a href="/pricing">Pricing</a>
        </div>
        <div>
          <h2>Company</h2>
          <a href="/#how-it-works">How It Works</a>
          <a href="/human-tutoring">Optional human tutoring</a>
          <a href="/resources">Learning Resources</a>
          <a href="/ai-lesson-generator">NovaSprout Clear</a>
          <a href={appStoreUrl} target="_blank" rel="noreferrer">NovaSprout AI Tutor app</a>
        </div>
        <div>
          <h2>Support & policies</h2>
          <a href="/portal">Human tutoring portal</a>
          <a href="/become-a-tutor">Become a Tutor</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Use</a>
          <a href="/refund-policy">Refund Policy</a>
          <a href="/safeguarding">Safeguarding</a>
        </div>
        <div>
          <h2>Contact</h2>
          <a href={intakeFormUrl} target="_blank" rel="noreferrer"><ClipboardList aria-hidden="true" />Student intake form</a>
          <a href={`mailto:${contactEmail}`}><Mail aria-hidden="true" />{contactEmail}</a>
          {contactPhone && (<a href={contactPhoneHref}><Phone aria-hidden="true" />{contactPhone}</a>)}
        </div>
      </div>
      <div className="ns-footer-bottom">
        <span>© {new Date().getFullYear()} NovaSprout Learning</span>
        <span>Operated by {legalOperator}{legalAddress ? " · " + legalAddress : ""}</span>
      </div>
    </footer>
  );
}
