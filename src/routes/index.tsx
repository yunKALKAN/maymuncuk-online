import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { CikoOperator } from "@/components/ciko/operator";
import { Contact } from "@/components/landing/contact";
import { LandingDialogs } from "@/components/landing/dialogs";
import { EcosystemBar } from "@/components/landing/ecosystem-bar";
import { Ethics } from "@/components/landing/ethics";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PanelsGrid } from "@/components/landing/panels-grid";
import { Pricing } from "@/components/landing/pricing";
import { SectorFinder } from "@/components/landing/sector-finder";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { useWorkspace } from "@/store/workspace";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const hydrate = useWorkspace((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <EcosystemBar />
        <SectorFinder />
        <PanelsGrid />
        <HowItWorks />
        <Ethics />
        <Pricing />
        <Contact />
      </main>
      <SiteFooter />
      <LandingDialogs />
      <CikoOperator mode="gateway" />
      <Toaster theme="dark" position="bottom-center" richColors={false} />
    </div>
  );
}
