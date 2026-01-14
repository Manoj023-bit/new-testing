"use client";

import Script from "next/script";

export default function SEOScripts() {
  return (
    <>
      {/* Google Tag Manager */}
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        strategy="afterInteractive"
      />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `,
        }}
      />

      {/* Schema.org Structured Data */}
      <Script
        id="schema-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Mitgub",
            url: "https://mitgub.com",
            logo: "https://mitgub.com/logo.png",
            description:
              "Professional web design and development agency specializing in custom animated websites.",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "Customer Service",
              telephone: "+91-7387792023",
              email: "hr@mitgub.com",
            },
            sameAs: [
              "https://twitter.com/mitgub",
              "https://linkedin.com/company/mitgub",
              "https://instagram.com/mitgub",
            ],
            areaServed: "Worldwide",
          }),
        }}
      />
    </>
  );
}
