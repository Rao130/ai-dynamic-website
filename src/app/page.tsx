"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AgencyHero } from "@/components/landing/AgencyHero";
import { IndustryPicker } from "@/components/landing/IndustryPicker";
import { IndustryPageContent } from "@/components/IndustryPageContent";
import { PageTransition, TransitionVeil } from "@/components/chrome/PageTransition";
import { useIndustry } from "@/context/IndustryContext";
import { getIndustryById } from "@/data/industries/registry";

function HomeInner() {
  const { industry, setIndustryId, isTransitioning } = useIndustry();
  const searchParams = useSearchParams();

  // Deep-link support: /?industry=gym pre-selects a business on load,
  // so shared links and the /industry/[id] SEO routes land in the right state.
  useEffect(() => {
    const requested = searchParams.get("industry");
    if (requested && getIndustryById(requested)) {
      setIndustryId(requested);
    }
    // Only run once on mount — subsequent switches go through the picker.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <TransitionVeil show={isTransitioning} />
      <PageTransition>
        {industry ? (
          <IndustryPageContent industry={industry} />
        ) : (
          <>
            <AgencyHero />
            <IndustryPicker />
          </>
        )}
      </PageTransition>
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeInner />
    </Suspense>
  );
}
