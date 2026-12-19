import { PageHero } from "@/components/shared/PageHero";
import { WorkGrid } from "@/components/shared/WorkGrid";
import { Statement } from "@/components/shared/Statement";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { AmazonCaseStudyLinks } from "@/components/amazon/AmazonCaseStudyLinks";
import { SectionHead } from "@/components/ui/SectionHead";
import { PortfolioGallery } from "@/components/work/PortfolioGallery";

export const metadata = {
  title: "Work",
  description:
    "Grid Space portfolio: websites, logos, book covers, character art and music covers, plus case studies in brand identity, web development and Amazon marketplace growth.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            Explore <em className="lime-accent not-italic">our work.</em>
          </>
        }
        description="Websites, logos, book covers, character art and music covers, plus the brands we've helped move from idea to impossible-to-ignore with web builds and growth work."
      />
      <section id="portfolio" className="px-5 pt-[130px] max-sm:pt-[88px] md:px-8">
        <div className="mx-auto max-w-[1220px]">
          <SectionHead
            eyebrow="Design portfolio"
            title="Made by hand, built to be noticed."
            desc="A selection of websites, identity, publishing, illustration and music artwork. Tap any piece to see it full size."
          />
          <PortfolioGallery />
        </div>
      </section>
      <section id="work" className="px-5 py-[130px] max-sm:py-[88px] md:px-8">
        <div className="mx-auto max-w-[1220px]">
          <SectionHead eyebrow="Case studies" title="Brands we've built and grown." />
          <WorkGrid />
        </div>
      </section>
      <AmazonCaseStudyLinks />
      <Statement caption="Want your project featured here next? Tell us what you're building. We reply within one business day." />
      <CtaBanner />
    </>
  );
}