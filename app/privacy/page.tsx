import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Title } from "@/components/ui/Title";
import { brand } from "@/data/content";

// DRAFT: needs review by you or a legal adviser. Remove `robots` and the notice once approved.
export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" }, robots: { index: false } };

const sections = [
  { title: "Your project brief", text: "The brief form works inside your browser. This website does not store what you type or send it to a server. When you choose to send your brief, WhatsApp opens with the text filled in, and we receive it only after you press send." },
  { title: "WhatsApp", text: "Messages you send us are also handled by WhatsApp under its own privacy policy. We use them to reply to your enquiry and plan your project." },
  { title: "Website analytics", text: "If analytics are switched on, we count actions such as page visits, WhatsApp clicks and completed briefs. We do not include your name, email address or project details in those counts." },
  { title: "Contact", text: `To ask about your information, or to have it corrected or deleted, write to ${brand.email}.` },
];

export default function Privacy() {
  return (
    <>
      <Header solid />
      <main id="main" tabIndex={-1} className="on-ivory bg-ivory pb-24 pt-32 text-navy lg:pt-44">
        <div className="shell">
          <div className="max-w-2xl">
            <Title as="h1" tone="light" lines={["Your *privacy.*"]} />
            <p className="mt-8 border border-bronze px-5 py-4 font-medium">Draft: this page is waiting for review and is not a final policy.</p>
            {sections.map((section) => (
              <section key={section.title} className="mt-10 border-t border-navy/20 pt-6">
                <h2 className="font-display text-2xl tracking-[-0.03em]">{section.title}</h2>
                <p className="mt-3 text-navy/80">{section.text}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
