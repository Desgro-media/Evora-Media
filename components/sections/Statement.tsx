import { ArrowRight } from "@/components/ui/icons";
import { TextReveal, WithStop } from "@/components/ui/TextReveal";
import { site } from "@/data/site";

export function Statement() {
  const { first, second } = site.statement;
  return (
    <section id="statement" data-nav="light" className="flex flex-col gap-[14vw] bg-paper px-side py-[28vw] outline-none md:gap-[6vw] md:py-[13vw]">
      <TextReveal as="h2" className="display t-statement max-w-[82vw] md:max-w-[46vw]">{first}</TextReveal>
      <TextReveal className="display t-statement max-w-[82vw] self-end text-right md:max-w-[54vw]">
        {second[0]} <span className="pop inline-block align-[-0.02em]"><ArrowRight className="inline-block h-[0.62em] w-auto text-red" /></span> <WithStop>{second[1]}</WithStop>
      </TextReveal>
    </section>
  );
}
