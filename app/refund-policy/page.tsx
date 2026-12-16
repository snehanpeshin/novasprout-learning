import { legalOperator, legalAddress } from "../lib/uk-market";
import { Mail, Phone } from "lucide-react";
import Footer from "../components/Footer";
import SiteHeader from "../components/SiteHeader";
import { contactEmail, contactPhone, contactPhoneHref } from "../site-data";

export const metadata = {
  title: "Refund Policy | NovaSprout Learning",
  description:
    "Refund and cancellation policy for NovaSprout Learning online tutoring services.",
  alternates: { canonical: "/refund-policy" }
};

export default function RefundPolicy() {
  return (
    <main className="policy-page ns-site ns-policy-page">
      <SiteHeader />
      <section className="policy-hero">
        <p className="ns-eyebrow">Refund Policy</p>
        <h1>Simple refund rules and first-session fit guarantee.</h1>
        <p>
          NovaSprout Learning is operated by {legalOperator}{legalAddress ? ", " + legalAddress : ""}. This policy explains how refunds, cancellations, and rescheduling
          work for our online tutoring services.
        </p>
      </section>

      <section className="policy-content">
        <article>
          <h2>UK statutory rights</h2>
          <p>Nothing in this policy limits statutory rights. UK customers purchasing online may have a 14-day cancellation period. Any request for early performance or supply of digital content, and any applicable acknowledgement of loss of cancellation rights, must be agreed separately before supply begins. Contact us to exercise your cancellation rights.</p>
          <h2>Free Demo Class</h2>
          <p>
            The first demo class is free. There is no payment required for the demo,
            so there is no refund needed if you decide not to continue afterward.
          </p>
        </article>

        <article>
          <h2>Single Tutoring Sessions</h2>
          <p>
            Paid single tutoring sessions are refundable if cancelled at least 24 hours
            before the scheduled session time. Sessions cancelled with less than 24 hours
            notice, or missed without notice, are generally non-refundable.
          </p>
          <p>
            First-session fit guarantee: if the first paid tutoring session is not a good
            fit, contact us within 24 hours after the session. We will offer either a refund
            for that session or a replacement session.
          </p>
        </article>

        <article>
          <h2>Monthly Tutoring Packages</h2>
          <p>
            Completed tutoring sessions are not refundable. If you cancel a monthly package,
            we may refund the unused future sessions in that package after subtracting any
            completed sessions, payment processing costs, or discounts already applied.
          </p>
        </article>

        <article>
          <h2>Website AI Lessons</h2>
          <p>If the server cannot start a usable AI lesson, the lesson allowance is restored when that failure is confirmed. This restores a lesson credit, not a Stripe payment refund. Contact NovaSprout with your Stripe receipt for a payment-refund request or a lesson that remains stuck. Requests are reviewed individually. Cancel monthly renewal in Manage billing; paid access continues until the current period ends.</p>
          </article><article>
          <h2>Technical Issues</h2>
          <p>
            If a session cannot happen because of a technical issue on our side, we will
            offer a rescheduled session or a refund for that session. If a student has a
            local internet, device, or login issue, we will first try to reschedule when
            reasonable.
          </p>
        </article>

        <article>
          <h2>How to Request a Refund</h2>
          <p>
            To request a refund or reschedule, contact us with the student's name, session
            date, payment email, and a short explanation. Refunds are reviewed case by case
            and, when approved, are returned to the original payment method.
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
            We may update this Refund Policy from time to time. When we do, we will update
            the effective date on this page.
          </p>
        </article>
      </section>

      <Footer />
    </main>
  );
}
