import { ClientReviews } from "@components/site/ClientReviews";
import { Hero } from "@components/site/Hero";
import { QuoteCtaBanner } from "@components/site/QuoteCtaBanner";
import { RoofitFlipStrip } from "@components/site/RoofitFlipStrip";
import { StoryChapter } from "@components/site/StoryChapter";
import { roofitChapters } from "@data/roofit";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RoofitFlipStrip />
      {roofitChapters.map((chapter) => (
        <StoryChapter
          chapter={chapter}
          key={chapter.id}
        />
      ))}
      <ClientReviews />
      <QuoteCtaBanner />
    </>
  );
}
