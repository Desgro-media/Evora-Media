import { PageFrame } from "@/components/layout/PageFrame";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Films } from "@/components/sections/Films";
import { Glimpse } from "@/components/sections/Glimpse";
import { Hero } from "@/components/sections/Hero";
import { Markets } from "@/components/sections/Markets";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { ServiceStrip } from "@/components/sections/ServiceStrip";
import { Work } from "@/components/sections/Work";
import { brand, markets, services } from "@/data/content";
import { siteUrl } from "@/lib/site";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  slogan: brand.tagline,
  description: brand.description,
  url: siteUrl,
  logo: `${siteUrl}/images/evora-logo-square.png`,
  email: brand.email,
  areaServed: markets.items.map((market) => ({ "@type": "Country", name: market.name })),
  knowsAbout: services.items.map((service) => service.name),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: `+${brand.whatsapp.number}` },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <PageFrame>
        <Hero />
        <ServiceStrip />
        <Approach />
        <Services />
        <Work />
        <Glimpse />
        <Films />
        <Process />
        <Markets />
        <Contact />
      </PageFrame>
    </>
  );
}
