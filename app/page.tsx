import { PageShell } from "@/components/providers/Experience";
import { CameraZoom } from "@/components/sections/CameraZoom";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Loader } from "@/components/sections/Loader";
import { Nav } from "@/components/sections/Nav";
import { Projects } from "@/components/sections/Projects";
import { Quote } from "@/components/sections/Quote";
import { Services } from "@/components/sections/Services";
import { Statement } from "@/components/sections/Statement";
import { Films } from "@/components/sections/Films";
import { Ticker } from "@/components/sections/Ticker";
import { SkipLink } from "@/components/ui/SkipLink";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Loader />
      <Nav />
      <PageShell>
        <main id="main">
          <Hero />
          <Statement />
          <CameraZoom />
          <Quote />
          <Ticker />
          <Services />
          <Projects />
          <Films />
        </main>
        <Footer />
      </PageShell>
    </>
  );
}
