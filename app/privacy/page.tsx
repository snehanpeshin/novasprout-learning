import { legalOperator, legalAddress } from "../lib/uk-market";
import { Mail, Phone } from "lucide-react";
import Footer from "../components/Footer";
import SiteHeader from "../components/SiteHeader";
import { contactEmail, contactPhone, contactPhoneHref } from "../site-data";

export const metadata = {
  title: "Privacy Policy | NovaSprout Learning",
  description:
    "Privacy information for NovaSprout Learning.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPolicy() {
  return (
    <main className="policy-page ns-site ns-policy-page">
      <SiteHeader />
      <section className="policy-hero">
        <p className="ns-eyebrow">Privacy Policy</p>
        <h1>How we protect student and parent information.</h1>
        <p>
          NovaSprout Learning is operated by {legalOperator}{legalAddress ? ", " + legalAddress : ""}. This Privacy Policy explains how NovaSprout Learning collects, uses,
          and protects information when families use our website, forms, booking links,
          mobile app, AI learning tools, online tutoring resources, and related services.
        </p>
      </section>

      <section className="policy-content">
        <article>
          <h2>Information We Collect</h2>
          <p>
            We may collect information that a parent, guardian, student, or prospective
            customer chooses to share with us, including names, email addresses, phone
            numbers, student grade level, subject interests, learning goals, scheduling
            preferences, messages, and information submitted through intake forms or lead
            forms.
          </p>
          <p>
            During tutoring, we may also create or receive session notes, homework details,
            learning observations, shared documents, or other educational materials needed
            to support the student.
          </p>
          <p>
            When a user creates an AI lesson, we process the selected grade, subject, topic,
            learning goal, and any optional question the user enters. Users should not enter
            sensitive personal information in an AI lesson request.
          </p>
        </article>

        <article>
          <h2>How We Use Information</h2>
          <p>We use information to:</p>
          <ul>
            <li>Respond to inquiries and schedule consultations.</li>
            <li>Understand student goals and recommend tutoring support.</li>
            <li>Provide online tutoring, notes, resources, and follow-up communication.</li>
            <li>Generate requested AI lessons, educational visuals, narrated animations, quizzes, and lesson PDFs.</li>
            <li>Improve our website, services, and educational materials.</li>
            <li>Send service-related messages, reminders, and updates.</li>
            <li>Measure advertising performance and website activity.</li>
          </ul>
        </article>

        <article>
          <h2>Saved Website Lessons and Student Accounts</h2>
          <p>When you create a website learning account, Amazon Cognito manages your email verification, password, authenticator sign-in, and account sessions. NovaSprout stores your saved written lessons, learner level, topic, learning goal, written practice attempts, quiz choices, corrections, and lesson position in Amazon DynamoDB so you can continue on another device. For learners under 18, a parent or guardian should manage the account.</p>
          <p>Saving is optional. Use Remove lesson in My learning to delete a saved lesson and its progress. Saved written lessons are retained until you remove them or request deletion. You can contact us about account deletion or other privacy requests. Videos and PDFs use separate download controls and are not added to the cloud lesson library. Progress is a record of practice and review, not a verified mastery score.</p>
          <p>Website sign-in uses necessary session cookies. Authentication tokens are not placed in browser local storage. A learning account does not replace a purchase or extend an AI follow-up allowance.</p>
        </article>

        <article>
          <h2>NovaSprout Mobile App</h2>
          <p>
            The NovaSprout mobile app stores downloaded lesson PDFs, lesson history, and quiz
            scores locally on the user's device. A beta access code is stored in the device's
            secure keychain. Users can remove saved lessons from the app settings, and removing
            the app removes this locally stored app data.
          </p>
          <p>
            Lesson requests are sent securely to NovaSprout servers and AI service providers to
            create the requested educational content. The mobile app does not contain our AI
            provider credentials. It may display Google AdMob advertising outside active lessons
            and quizzes. Consent is requested where required, and ad requests are configured for
            age-appropriate, limited-personalization treatment.
          </p>
          <p>
            AI lesson purchases and subscriptions are processed by Apple through StoreKit. We
            receive an Apple-signed transaction identifier, product identifier, purchase status,
            and subscription expiration information to confirm access, prevent reuse of a
            single-lesson purchase, and apply monthly lesson limits. We do not receive the user's
            full payment-card details from Apple.
          </p>
        </article>

        <article>
          <h2>Students and Children</h2>
          <p>
            NovaSprout Learning is designed to support students, including younger learners,
            but we expect parents or guardians to initiate contact, complete forms, make
            bookings, and provide consent for tutoring services when required. We do not
            knowingly ask children to submit personal information without parent or guardian
            involvement.
          </p>
          <p>
            Parents or guardians may contact us to review, update, or request deletion of a
            student's personal information.
          </p>
        </article>

        <article>
          <h2>Third-Party Services</h2>
          <p>
            We use trusted third-party services to run the website and provide tutoring. These
            may include AWS Amplify for hosting, Amazon Cognito for website sign-in, Amazon DynamoDB for saved lessons and progress, Supabase for secure request and service records,
            Calendly for booking, Google Forms or similar
            tools for intake forms, Gmail or Google Workspace for email, Google Meet or Zoom
            for online sessions, YouTube for video resources, OpenAI for AI-assisted educational
            content and images, Google Ads or Google tags for website advertising and
            measurement, Google AdSense for website advertising, and Google AdMob for optional
            advertising in the mobile app.
          </p>
          <p>
            These services may process information according to their own privacy policies and
            settings. We only use them to operate NovaSprout Learning and communicate with
            students and parents.
          </p>
        </article>

        <article>
          <h2>Website AI Tutor Purchases and Questions</h2>
          <p>Stripe processes website payments. We store payment records in Supabase and hashed lesson-usage counters in a server-only AWS DynamoDB ledger. Necessary secure cookies activate paid access and connect checkout to the purchasing browser. A private purchase access code can restore that access; keep it confidential.</p>
          <p>Lesson topics, grade preferences, and optional questions are sent to OpenAI. Background lesson generation uses OpenAI response storage so we can retrieve the completed lesson and ground follow-up tutoring in it. Guided questions and short conversation context are processed with response storage disabled. Do not include student names, contact details, or sensitive personal information in learning requests.</p>
          <p>Personalized video storyboards and narration are generated from the completed lesson. The storyboard and size-bounded narration clips and optional illustrations are temporarily cached on our servers and access expires with the lesson ticket; expired records are removed through automatic database cleanup. Narration buffers and video exports are prepared in your browser, and you can choose to save a copy. Video export captures the generated diagrams and AI voice, without recording the student's microphone, camera, or screen.</p>
          </article><article>
          <h2>Cookies and Advertising</h2>
          <p>
            Optional Google Ads and analytics storage is denied by default. If you select
            "Accept cookies," Google may use cookies or similar technologies to measure website
            activity and advertising performance. If you decline, those optional storage signals
            remain denied. Your choice is saved in your browser and can be changed through the
            Cookie settings button.
          </p>
        </article>

        <article>
          <h2>How We Share Information</h2>
          <p>
            We do not sell student or parent personal information. We may share information
            only with service providers that help us operate tutoring, booking, communication,
            hosting, forms, analytics, or advertising, or when required by law or necessary to
            protect safety, security, or legal rights.
          </p>
        </article>

        <article>
          <h2>Data Security and Retention</h2>
          <p>
            We use reasonable administrative and technical safeguards to protect information.
            No internet service can guarantee absolute security, but we aim to limit access to
            information to people and tools that need it to provide tutoring services.
          </p>
          <p>
            We keep information for as long as needed to provide services, respond to inquiries,
            maintain records, improve our offerings, or meet legal and operational needs.
          </p>
        </article>

        <article>
          <h2>UK privacy rights</h2>
          <p>Where UK data protection law applies, you may also have rights to restriction, objection, data portability and withdrawal of consent. You can raise a concern with the <a href="https://ico.org.uk/">Information Commissioner’s Office</a>. Some service providers process data outside the UK; the applicable transfer safeguards, retention periods and controller details must be confirmed before UK launch.</p>
          <h2>Your Choices</h2>
          <p>
            You may contact us to request access, correction, or deletion of personal
            information, or to ask us to stop contacting you for non-essential communications.
            Some information may need to be retained for legitimate business, legal, safety, or
            recordkeeping reasons.
          </p>
        </article>

        <article>
          <h2>Contact Us</h2>
          <p>
            For privacy questions or requests, contact NovaSprout Learning ({legalOperator}) at:
          </p>
          <a className="policy-email" href={`mailto:${contactEmail}`}>
            <Mail aria-hidden="true" size={18} />
            {contactEmail}
          </a>
          {contactPhone && (<a className="policy-email" href={contactPhoneHref}>
            <Phone aria-hidden="true" size={18} />
            {contactPhone}
          </a>)}
        </article>

        <article>
          <h2>Policy Updates</h2>
          <p>
            We may update this Privacy Policy from time to time. When we do, we will update the
            effective date on this page.
          </p>
        </article>
      </section>

      <Footer />
    </main>
  );
}
