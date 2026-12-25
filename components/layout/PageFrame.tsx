import { Footer } from "./Footer";
import { Header } from "./Header";
import { WhatsAppFloat } from "./WhatsAppFloat";

/** Header, main content, footer and the sticky WhatsApp button, shared by every page. */
export function PageFrame({ children, solidHeader = false, className }: { children: React.ReactNode; solidHeader?: boolean; className?: string }) {
  return (
    <>
      <Header solid={solidHeader} />
      <main id="main" tabIndex={-1} className={className}>{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
