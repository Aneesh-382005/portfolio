import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Header from "@/components/header";
import ActiveSectionContextProvider from "@/context/active-section-context";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ConsoleBanner from "@/components/console-banner";
import ShakeEasterEgg from "@/components/shake-easter-egg";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://www.aneeshgrover.me";
const title = "Aneesh Grover | Software Engineer & University of Toledo CS Student";
const description =
  "Aneesh Grover is a Computer Science student at the University of Toledo and a software engineer building backend systems, dev infrastructure, MCP servers, and AI agents.";

// ProfilePage + Person structured data: establishes "Aneesh Grover" as a
// distinct entity so search engines stop treating the name as a misspelling of
// someone else. ProfilePage is a Google-supported type, so Search Console
// validates it under "Profile page".
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profilepage`,
  url: siteUrl,
  name: title,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Aneesh Grover",
    url: siteUrl,
    image: `${siteUrl}/profile.jpeg`,
    jobTitle: "Software Engineer",
    description,
    worksFor: { "@type": "Organization", name: "EventPin, Inc." },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "University of Toledo",
      url: "https://www.utoledo.edu",
    },
    knowsAbout: [
      "Backend engineering",
      "Distributed systems",
      "Developer infrastructure",
      "Model Context Protocol (MCP)",
      "AI agents",
    ],
    sameAs: [
      "https://github.com/Aneesh-382005",
      "https://www.linkedin.com/in/aneesh-grover/",
      "https://devpost.com/Aneesh-382005",
    ],
  },
};

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Aneesh Grover",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body
        className={`${inter.className} bg-gray-50 text-gray-950 relative pt-28 sm:pt-36 dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="bg-[#fbe2e3] absolute top-[-6rem] -z-10 right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#946263]"></div>
        <div className="bg-[#dbd7fb] absolute top-[-1rem] -z-10 left-[-35rem] h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]"></div>

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <Header />
            {children}
            <Footer />

            <Toaster position="top-right" />
            <ThemeSwitch />
            <ConsoleBanner />
            <ShakeEasterEgg />
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}