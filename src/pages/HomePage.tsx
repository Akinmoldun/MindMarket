import { AudienceParallax } from "../components/AudienceParallax";
import { DeluxeCallout } from "../components/DeluxeCallout";
import { FeaturedArticles } from "../components/FeaturedArticles";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { HomepageTimeline } from "../components/HomepageTimeline";
import { NumbersStack } from "../components/NumbersStack";
import { useScrollEffects } from "../hooks/useScrollEffects";

/** The home page sections, top to bottom. */
export function HomePage() {
  useScrollEffects();
  return (
    <>
      <Hero />
      <HomepageTimeline />
      <DeluxeCallout />
      <AudienceParallax />
      <NumbersStack />
      <FeaturedArticles />
      <Footer />
    </>
  );
}
