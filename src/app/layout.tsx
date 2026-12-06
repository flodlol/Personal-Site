import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "../styles/globals.css";

const text = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const GA_MEASUREMENT_ID = "G-9TSXZ3V92H";

const description =
  "Jonas Meuleman (flodlol) is an Industrial Engineering student, option Electromechanics, at KU Leuven, and the solo founder of Study-Track, a study tool with 20k+ users. He builds webapps and developer tools.";

export const metadata: Metadata = {
  metadataBase: new URL("https://flodlol.dev"),
  title: "Jonas | Portfolio",
  description,
  keywords: [
    "Jonas Meuleman",
    "flodlol",
    "KU Leuven",
    "Industrial Engineering",
    "Study-Track",
    "Hand-Outs",
    "Statics NVM",
    "Tagbridge",
    "Tallyho",
    "Cuelog",
    "software developer",
    "web developer",
  ],
  authors: [{ name: "Jonas Meuleman", url: "https://flodlol.dev" }],
  creator: "Jonas Meuleman",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "flodlol.dev",
    title: "Jonas | Portfolio",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Hi, I'm Jonas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jonas | Portfolio",
    description,
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-96x96.png", type: "image/png", sizes: "96x96" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/favicon/site.webmanifest",
};

// Tints the accent stripe on Discord/Slack embeds.
export const viewport: Viewport = {
  themeColor: "#9dacff",
};

// Ties the "Jonas Meuleman" identity to this site and its projects for
// search engines, separate from unrelated online aliases/profiles.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jonas Meuleman",
  alternateName: "flodlol",
  url: "https://flodlol.dev",
  image: "https://flodlol.dev/flod-icon.png",
  description,
  jobTitle: "Industrial Engineering Student (Electromechanics) & Solo Founder of Study-Track",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "KU Leuven",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "KU Leuven",
  },
  sameAs: ["https://github.com/flodlol"],
  knowsAbout: [
    "React",
    "TypeScript",
    "Next.js",
    "Python",
    "Firebase",
    "Automation",
    "Developer Tooling",
    "Entrepreneurship",
    "Customer Support",
    "Marketing",
  ],
  owns: [
    {
      "@type": "SoftwareApplication",
      name: "Study-Track",
      url: "https://study-track.app",
      applicationCategory: "Productivity",
    },
    {
      "@type": "SoftwareApplication",
      name: "Hand-Outs",
      url: "https://hand-outs.com",
      applicationCategory: "Productivity",
    },
    {
      "@type": "SoftwareApplication",
      name: "Statics NVM",
      url: "https://sterkteleer.flodlol.dev",
      applicationCategory: "EducationalApplication",
    },
    {
      "@type": "SoftwareApplication",
      name: "Tagbridge",
      url: "https://github.com/flodlol/Tagbridge",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Windows, macOS",
    },
    {
      "@type": "SoftwareApplication",
      name: "Tallyho",
      url: "https://github.com/flodlol/Tallyho",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS",
    },
    {
      "@type": "SoftwareApplication",
      name: "Cuelog",
      url: "https://github.com/flodlol/Cuelog",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows",
    },
  ],
};

export default function RootLayout({
  children,
  drawer,
}: Readonly<{
  children: React.ReactNode;
  drawer: React.ReactNode;
}>) {
  return (
    <html lang="en" className={text.variable} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {process.env.NODE_ENV === "production" && (
          <script
            id="google-analytics-loader"
            dangerouslySetInnerHTML={{
              __html: `
              (() => {
                let loaded = false;
                const loadAnalytics = () => {
                  if (loaded) return;
                  loaded = true;

                  window.dataLayer = window.dataLayer || [];
                  window.gtag = function(){window.dataLayer.push(arguments);};
                  window.gtag('js', new Date());
                  window.gtag('config', '${GA_MEASUREMENT_ID}');

                  const script = document.createElement('script');
                  script.async = true;
                  script.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
                  document.head.appendChild(script);
                };

                ['click', 'keydown'].forEach((eventName) => {
                  window.addEventListener(eventName, loadAnalytics, {
                    once: true,
                    passive: true,
                  });
                });

              })();
            `,
            }}
          />
        )}
        {children}
        {drawer}
      </body>
    </html>
  );
}
