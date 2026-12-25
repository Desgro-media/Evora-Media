import { PageFrame } from "@/components/layout/PageFrame";
import { Contact } from "@/components/sections/Contact";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Contact", description: pages.contact.description, path: "/contact" });

export default function ContactPage() {
  return (
    <PageFrame solidHeader>
      <Contact page />
    </PageFrame>
  );
}
