import { PageFrame } from "@/components/layout/PageFrame";
import { PageHero } from "@/components/layout/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { ServiceRows } from "@/components/sections/ServiceRows";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Services", description: pages.services.description, path: "/services" });

export default function Services() {
  return (
    <PageFrame>
      <PageHero {...pages.services} />
      <ServiceRows />
      <CallToAction />
    </PageFrame>
  );
}
