import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Flow } from "@/components/flow";
import { Audiences } from "@/components/audiences";
import { Footer } from "@/components/footer";
import { ComingBanner } from "@/components/coming-banner";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Flow />
        <Audiences />
      </main>
      <ComingBanner />
      <Footer />
    </>
  );
}
