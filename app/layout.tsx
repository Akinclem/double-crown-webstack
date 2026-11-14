import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { LazyClientComponents } from "@/components/layout/LazyClientComponents";
import { SiteNav } from "@/components/layout/SiteNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageTransition } from "@/components/ui/PageTransition";
import { JsonLd } from "@/components/seo/JsonLd";
import { getOrganizationSchema, getAiTargetedFaqSchema, getWebsiteSchema } from "@/lib/seo/schema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#004aad",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Double Crown Healthcare Limited — Premier Home Care & Housing Support in Scotland",
    template: "%s | Double Crown Healthcare Limited",
  },
  description:
    "Double Crown Healthcare Limited provides high-quality, compassionate home care and housing support services in Beith, Renfrewshire, North Ayrshire, and Glasgow, Scotland, UK.",
  authors: [{ name: "PrimeClovis Management Solutions and Technologies" }],
  creator: "PrimeClovis Management Solutions and Technologies",
  publisher: "Double Crown Healthcare Limited",
  keywords: [
    "best care company in Scotland",
    "Double Crown Healthcare",
    "Double Crown Healthcare Beith",
    "home care Renfrewshire",
    "housing support North Ayrshire",
    "domiciliary care Scotland",
    "care at home Beith",
    "elderly home care Glasgow",
    "dementia care Renfrewshire",
    "respite care Beith",
    "complex care Ayrshire",
    "Olamide Adekanmbi care manager",
  ],
  metadataBase: new URL("https://dccare.uk"),
  alternates: {
    canonical: "https://dccare.uk/",
  },
  openGraph: {
    type: "website",
    siteName: "Double Crown Healthcare Limited",
    locale: "en_GB",
    title: "Double Crown Healthcare Limited — Best Home Care & Housing Support in Scotland",
    description:
      "High-grade home care, domiciliary care, housing support, and companion care across Beith, Renfrewshire, North Ayrshire, and Glasgow.",
    url: "https://dccare.uk",
    images: [
      {
        url: "/care_logo.png",
        width: 512,
        height: 512,
        alt: "Double Crown Healthcare Limited — Premier Care Provider in Scotland",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Double Crown Healthcare Limited — Best Home Care & Housing Support in Scotland",
    description:
      "Compassionate domiciliary care and housing support across Beith, Renfrewshire, North Ayrshire, and Glasgow.",
    images: ["/care_logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/care_logo.png",
    apple: "/care_logo.png",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Double Crown Care",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = getOrganizationSchema();
  const faqSchema = getAiTargetedFaqSchema();
  const websiteSchema = getWebsiteSchema();

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('dc-theme');
                  if (savedTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else if (savedTheme === 'light') {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-body antialiased overflow-x-hidden w-full max-w-full transition-colors duration-300">
        <JsonLd data={orgSchema} />
        <JsonLd data={faqSchema} />
        <JsonLd data={websiteSchema} />
        <SiteNav />
        <main className="min-h-screen overflow-x-hidden w-full max-w-full">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <SiteFooter />
        <LazyClientComponents />
        {process.env.NODE_ENV === "production" ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                if ('serviceWorker' in navigator) {
                  window.addEventListener('load', function() {
                    navigator.serviceWorker.register('/sw.js').catch(function(err) {
                      console.error('ServiceWorker registration failed: ', err);
                    });
                  });
                }
              `,
            }}
          />
        ) : (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    for (let registration of registrations) {
                      registration.unregister().then(function(success) {
                        if (success) {
                          console.log('Stale dev ServiceWorker unregistered successfully.');
                          window.location.reload();
                        }
                      });
                    }
                  });
                }
              `,
            }}
          />
        )}
      </body>
    </html>
  );
}
