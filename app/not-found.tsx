import { Header } from "@/components/layout/Header";
import { ButtonLink } from "@/components/ui/Actions";
import { Title } from "@/components/ui/Title";

export default function NotFound() {
  return (
    <>
      <Header solid />
      <main id="main" tabIndex={-1} className="shell flex min-h-svh flex-col items-start justify-center py-32">
        <p className="eyebrow text-gold">Error 404</p>
        <Title as="h1" lines={["This space is", "still *empty.*"]} className="mt-6" />
        <p className="mt-6 max-w-md text-ivory/75">The page you are looking for does not exist or has moved.</p>
        <ButtonLink href="/" className="mt-9">Back to home</ButtonLink>
      </main>
    </>
  );
}
