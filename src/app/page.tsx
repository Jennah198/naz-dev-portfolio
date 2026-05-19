import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { DualIdentity } from "@/components/home/dual-identity";
import { ExecutionFramework } from "@/components/home/execution-framework";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { TrustBar } from "@/components/home/trust-bar";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Hero />
      </div>
      <TrustBar />
      <DualIdentity />
      <ExecutionFramework />
      <Projects />
      <About />
      <Contact />
    </main>
  );
}
