import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";

// TODO: replace the body text with your real policies before launch.
const pages: Record<string, { title: string; body: string }> = {
  privacy: { title: "Privacy", body: "[Your privacy policy goes here.]" },
  terms: { title: "Terms", body: "[Your terms of service go here.]" },
};
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: pages[(await params).slug]?.title, robots: { index: false } };
}

export default async function Legal({ params }: Props) {
  const page = pages[(await params).slug];
  if (!page) notFound();
  return (
    <main data-nav="light" className="flex min-h-dvh flex-col items-start justify-between gap-16 px-side py-10">
      <h1 className="display t-title">{page.title}<span className="stop" aria-hidden /></h1>
      <p className="max-w-prose">{page.body}</p>
      <Button href="/">Back to home</Button>
    </main>
  );
}
