import { PageFrame } from "@/components/layout/PageFrame";
import { PageHero } from "@/components/layout/PageHero";
import { Approach } from "@/components/sections/Approach";
import { CallToAction } from "@/components/sections/CallToAction";
import { Markets } from "@/components/sections/Markets";
import { Principles } from "@/components/sections/Principles";
import { Process } from "@/components/sections/Process";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "About", description: pages.about.description, path: "/about" });

export default function About() {
  return (
    <PageFrame>
      <PageHero {...pages.about} />
      <Approach numbered={false} />
      <Principles />
      <Markets />
      <Process numbered={false} />
      <CallToAction />
    </PageFrame>
  );
}
