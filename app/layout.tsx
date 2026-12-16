import type { Metadata } from "next";
import AiTutorPromo from "./components/AiTutorPromo";
import MarketingScripts from "./components/MarketingScripts";
import CookieConsent from "./components/CookieConsent";
import "./styles.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.novasproutlearning.com"),
  title: "NovaSprout AI Tutor | Learn One Step at a Time",
  description:
    "Learn with NovaSprout Clear: visual AI lessons, guided practice, feedback, and checks for understanding. Human tutoring is optional.",
  applicationName: "NovaSprout Learning",
  category: "education",
  icons: { icon: "/novasprout-logo.png", apple: "/novasprout-logo.png" },
  robots: { index: false, follow: false },
  openGraph: {
    siteName: "NovaSprout Learning",
    locale: "en_GB",
    type: "website"
  },
  twitter: { card: "summary_large_image" }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <head>
        {process.env.NEXT_PUBLIC_ENABLE_MARKETING === "true" && <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'ad_storage': 'denied',
                'analytics_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'wait_for_update': 500
              });
              try {
                if (window.localStorage.getItem('novasprout_cookie_consent') === 'accepted') {
                  gtag('consent', 'update', {
                    'ad_storage': 'granted',
                    'analytics_storage': 'granted',
                    'ad_user_data': 'granted',
                    'ad_personalization': 'granted'
                  });
                }
              } catch (error) {}
              gtag('js', new Date());
              gtag('config', 'AW-18335791503');
            `
          }}
        />}

      </head>
      <body>
        {children}
        {process.env.NEXT_PUBLIC_ENABLE_MARKETING === "true" && <MarketingScripts />}
        <AiTutorPromo />
        {process.env.NEXT_PUBLIC_ENABLE_MARKETING === "true" && <CookieConsent />}
      </body>
    </html>
  );
}
