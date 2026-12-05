import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], display: "swap" });

export const metadata: Metadata = {
  // ... (ваш існуючий код metadata залишається без змін)
  metadataBase: new URL("https://www.cascade-electro.com.ua"),
  title: {
    default: "КАСКАД ЕЛЕКТРО | Енергія надійних рішень",
    template: "%s | КАСКАД ЕЛЕКТРО",
  },
  description:
    "Широкий асортимент електротехнічних товарів для дому, бізнесу та професійного монтажу. Кабель, автоматика, щити, розетки, освітлення та лічильники. Якість, перевірена часом.",
  keywords: [
    "електротехніка",
    "кабель",
    "провід",
    "автоматика",
    "щити",
    "розетки",
    "вимикачі",
    "освітлення",
    "лічильники",
    "електротовари",
    "Київ",
    "Україна",
  ],
  authors: [{ name: "КАСКАД ЕЛЕКТРО" }],
  creator: "КАСКАД ЕЛЕКТРО",
  publisher: "КАСКАД ЕЛЕКТРО",
  openGraph: {
    type: "website",
    locale: "uk_UA",
    url: "https://www.cascade-electro.com.ua",
    siteName: "КАСКАД ЕЛЕКТРО",
    title: "КАСКАД ЕЛЕКТРО | Енергія надійних рішень",
    description:
      "Широкий асортимент електротехнічних товарів для дому, бізнесу та професійного монтажу. Кабель, автоматика, щити, розетки, освітлення та лічильники.",
    images: [
      {
        url: "/OG-image.webp",
        width: 1200,
        height: 630,
        alt: "КАСКАД ЕЛЕКТРО - Електротехніка",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "КАСКАД ЕЛЕКТРО | Енергія надійних рішень",
    description:
      "Широкий асортимент електротехнічних товарів для дому, бізнесу та професійного монтажу.",
    images: ["/OG-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: "https://www.cascade-electro.com.ua",
  },
};

// НОВИЙ БЛОК: Структуровані дані для Google (Schema.org)
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness", // або "Store" / "ElectricalContractor"
  name: "КАСКАД ЕЛЕКТРО",
  description:
    "Постачальник електротехнічної продукції, кабелю, автоматики, щитів та освітлення.",
  url: "https://www.cascade-electro.com.ua",
  telephone: "+380981117018",
  email: "ukrenergo21@gmail.com",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "вул. Шовковична, буд. 13/2, офіс 11",
      addressLocality: "Київ",
      addressCountry: "UA",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "вул. Машинобудівників, буд. 23, прим. 4",
      addressLocality: "Вишневе",
      addressRegion: "Київська область",
      addressCountry: "UA",
    },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:30",
  },
  logo: "https://www.cascade-electro.com.ua/logo.svg",
  image: "https://www.cascade-electro.com.ua/OG-image.webp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <head>
        {/* Вставляємо JSON-LD у head */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
