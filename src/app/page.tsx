import { Background } from "@/components/layout/background";
import { Hero } from "@/components/sections/hero";
import { Ecosystem } from "@/components/sections/ecosystem";
import { About } from "@/components/sections/about";

export default function HomePage() {
  return (
    <main className="relative">
      <Background />
      <Hero />
      <Ecosystem />
      <About />
    </main>
  );
}
