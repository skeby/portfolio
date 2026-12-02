import Contact from "@/components/layout/contact";
import Footer from "@/components/layout/footer";
import GitHubActivity from "@/components/layout/github-activity";
import Header from "@/components/layout/header";
import Hero from "@/components/layout/hero";
import Projects from "@/components/layout/projects";
import TypingStats from "@/components/layout/typing-stats";
import Marquee from "@/components/ui/marquee";

// Regenerate at least hourly so date-based content (the December photo in
// the hero) switches on time even if no data fetch sets a shorter window.
export const revalidate = 3600;

export default function Home() {
  return (
    <main id="top">
      <Header />
      <Hero />
      <Marquee />
      <Projects />
      <GitHubActivity />
      <TypingStats />
      <Contact />
      <Footer />
    </main>
  );
}
