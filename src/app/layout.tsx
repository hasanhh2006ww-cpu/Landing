import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-sans",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "د. أحمد الراشد - طبيب أسنان متخصص | عيادة راشد للأسنان",
  description:
    "عيادة راشد للأسنان - خدمات طب الأسنان بأحدث التقنيات: تنظيف الأسنان، تبييض، زراعة، تقويم، علاج العصب. احجز موعدك الآن لابتسامة صحية وجميلة.",
  keywords: [
    "طبيب أسنان",
    "عيادة أسنان",
    "زراعة أسنان",
    "تقويم أسنان",
    "تبييض الأسنان",
    "علاج عصب",
    "طب أسنان",
    "دنتال كلينك",
  ],
  authors: [{ name: "عيادة راشد للأسنان" }],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "عيادة راشد للأسنان",
    title: "د. أحمد الراشد - طبيب أسنان متخصص",
    description:
      "احجز موعدك الآن في عيادة راشد للأسنان. خدمات شاملة بأحدث التقنيات وأفضل الأسعار.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "عيادة راشد للأسنان",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "د. أحمد الراشد - طبيب أسنان متخصص",
    description:
      "احجز موعدك الآن في عيادة راشد للأسنان. خدمات شاملة بأحدث التقنيات.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "د. أحمد الراشد",
              description: "عيادة راشد للأسنان - خدمات طب الأسنان بأحدث التقنيات",
              address: {
                "@type": "PostalAddress",
                addressLocality: "الرياض",
                addressCountry: "SA",
              },
              telephone: "+966501234567",
              priceRange: "$$",
              openingHours: "Mo-Th 09:00-21:00, Fr 09:00-14:00",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
