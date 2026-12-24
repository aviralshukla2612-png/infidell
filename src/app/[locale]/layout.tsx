import React from 'react';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { EVerifyBadge } from '@/components/ui/EVerifyBadge';
import '@/app/globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ]
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    en: 'INFIDELL TECHNOLOGY | Executive Tech Recruitment & Talent Solutions USA',
    hi: 'इन्फिडेल टेक्नोलॉजी | यूएस एवं अंतर्राष्ट्रीय कार्यकारी भर्ती समाधान',
    gu: 'ઇન્ફિડેલ ટેકનોલોજી | યુએસ અને વૈશ્વિક એક્ઝિક્યુટિવ ભરતી સેવાઓ'
  };

  const descriptions: Record<string, string> = {
    en: 'Premier executive search, technical recruitment, and workforce solutions connecting top engineering, AI, and leadership talent with leading US enterprises and global innovation hubs.',
    hi: 'शीर्ष अमेरिकी उद्यमों और वैश्विक नवाचार केंद्रों के साथ इंजीनियरिंग, एआई और नेतृत्व प्रतिभा को जोड़ने वाली प्रमुख तकनीकी भर्ती फर्म।',
    gu: 'અગ્રણી યુએસ કંપનીઓ અને વૈશ્વિક ટેક હબ સાથે પ્રતિભાશાળી પ્રોફેશનલ્સને જોડતી અગ્રણી ટેકનોલોજી ભરતી ફર્મ.'
  };

  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
    keywords: [
      'Tech recruitment agency USA',
      'Executive search firm United States',
      'Software engineer recruitment US',
      'AI and Machine Learning talent acquisition',
      'IT staffing solutions North America',
      'Enterprise technical recruitment',
      'Silicon Valley executive recruiting',
      'New York tech recruiting agency',
      'Global workforce solutions',
      'Direct hire recruitment USA'
    ],
    metadataBase: new URL('https://infidelltechnology.com'),
    openGraph: {
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
      url: 'https://infidelltechnology.com',
      siteName: 'INFIDELL TECHNOLOGY',
      images: [
        {
          url: '/images/bg.png',
          width: 1672,
          height: 941,
          alt: 'INFIDELL TECHNOLOGY'
        }
      ],
      locale: locale,
      type: 'website'
    },
    alternates: {
      canonical: '/',
      languages: {
        en: '/'
      }
    },
    verification: {
      google: 'GdCj1ebooD7ge6YotLbWDEGKrVLjnnZldTD1lkc5R3E'
    },
    icons: {
      icon: [
        { url: '/infidell-infinity-icon.png', sizes: 'any' },
        { url: '/icon.png', sizes: '32x32', type: 'image/png' }
      ],
      shortcut: '/infidell-infinity-icon.png',
      apple: '/infidell-infinity-icon.png'
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);

  // Providing all messages to the client
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/infidell-infinity-icon.png" type="image/png" sizes="any" />
        <link rel="apple-touch-icon" href="/infidell-infinity-icon.png" />
        {/* Preload critical LCP Hero background visuals for instantaneous First Paint */}
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/images/lightbgphone.webp"
          media="(max-width: 639px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/lightbg.webp"
          media="(min-width: 640px)"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'EmploymentAgency',
              name: 'INFIDELL TECHNOLOGY',
              url: 'https://infidelltechnology.com',
              logo: 'https://infidelltechnology.com/infidell-infinity-icon.png',
              description: 'Premier executive tech recruitment, engineering talent placement, and enterprise staffing solutions across the United States and global markets.',
              address: [
                {
                  '@type': 'PostalAddress',
                  streetAddress: '30 N Gould St, STE R',
                  addressLocality: 'Sheridan',
                  addressRegion: 'WY',
                  postalCode: '82801',
                  addressCountry: 'US'
                },
                {
                  '@type': 'PostalAddress',
                  streetAddress: '1892/1 NATVERBHAI VAKIL, NI CHALI OPP NAGARI MILLS, Rajpur Gomtipur, Gomtipur',
                  addressLocality: 'Ahmedabad',
                  addressRegion: 'Gujarat',
                  postalCode: '380021',
                  addressCountry: 'IN'
                }
              ],
              telephone: '+1-307-300-7270',
              email: 'info@infidelltechnology.com',
              areaServed: ['US', 'CA', 'GB', 'Global'],
              serviceType: [
                'Executive Search',
                'Technical Staffing',
                'AI & Engineering Recruitment',
                'Direct Hire Placements',
                'Workforce Solutions'
              ]
            })
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('infidell-theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');}else{document.documentElement.classList.add('light');document.documentElement.classList.remove('dark');}}catch(e){}})();`
          }}
        />
      </head>
      <body className="bg-[#000000] text-white antialiased min-h-screen selection:bg-[#00E5F0]/30 selection:text-white transition-colors duration-300">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <SmoothScrollProvider>
              <Navbar />
              <main className="relative min-h-screen">
                {children}
              </main>
              <Footer />
              <EVerifyBadge />
              <WhatsAppButton />
            </SmoothScrollProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

