import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Flow } from "@/components/flow";
import { Audiences } from "@/components/audiences";
import { Footer } from "@/components/footer";
import { ComingBanner } from "@/components/coming-banner";

export default function Page() {
  return (
    // `home` scopes the Oswald/Barlow typography to this page only — see globals.css
    <div className="home">
      <Header />
      <main>
        <Hero />
        <Flow />
        <Audiences />
      </main>
      <ComingBanner />
      <Footer />
    </div>
  );
}
