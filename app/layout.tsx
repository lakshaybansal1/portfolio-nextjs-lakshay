import type { Metadata } from "next";
import "./globals.css";

const url = "https://lbansal.netlify.app";
const title = "Lakshay Bansal | Data & Backend Engineer";
const description = "Lakshay Bansal is an ETL developer in Albany, New York. Explore his work in healthcare data pipelines, backend engineering, and applied AI.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(url),
  alternates: { canonical: "/" },
  openGraph: { title, description, url, type: "website", siteName: "Lakshay Bansal" },
  twitter: { card: "summary", title, description },
  icons: { icon: "/favicon.svg" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lakshay Bansal",
  jobTitle: "ETL Developer",
  url,
  sameAs: [
    "https://github.com/lakshaybansal1",
    "https://www.linkedin.com/in/lakshay-bansal-274564220",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
      </body>
    </html>
  );
}
