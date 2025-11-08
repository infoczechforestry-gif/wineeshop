import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/Hero';
import SubscriptionSection from '@/components/SubscriptionSection';
import Bestsellers from '@/components/Bestsellers';
import FeaturedWines from '@/components/FeaturedWines';
import About from '@/components/About';
import TrustBar from '@/components/TrustBar';
import CustomerReviews from '@/components/CustomerReviews';

function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Veselý Koštýř",
    "url": "https://www.veselykostyr.cz", // Nahraďte skutečnou URL adresou
    "description": "Objevte výjimečná vína z vinařství Veselý Koštýř. Prémiová kvalita, tradiční výroba a moderní přístup. 200+ vín z 50+ vinařství přímo k vám domů.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.veselykostyr.cz/obchod?q={search_term_string}", // Nahraďte skutečnou URL adresou
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <Helmet>
        <title>Veselý Koštýř - Prémiová vína pro náročné z Moravy i světa</title>
        <meta name="description" content="Objevte výjimečná vína z vinařství Veselý Koštýř. Nabízíme 200+ vín z 50+ vinařství. Prémiová kvalita, tradiční výroba a moderní přístup. Doručení až k vám domů." />
        <meta property="og:title" content="Veselý Koštýř - Prémiová vína pro náročné" />
        <meta property="og:description" content="Nejlepší moravská a zahraniční vína na jednom místě. Objevte poklady vinic." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1672794568473-c1c535b64a8c" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <Hero />
      <Bestsellers />
      <SubscriptionSection />
      <FeaturedWines />
      <TrustBar />
      <CustomerReviews />
      <About />
    </>
  );
}

export default HomePage;