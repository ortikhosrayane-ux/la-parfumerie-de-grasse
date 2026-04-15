"use client";

import dynamic from "next/dynamic";

const CustomCursor     = dynamic(() => import("@/app/components/CustomCursor"),     { ssr: false });
const MouseTrail       = dynamic(() => import("@/app/components/MouseTrail"),       { ssr: false });
const SocialProofNotif = dynamic(() => import("@/app/components/SocialProofNotif"), { ssr: false });
const WhatsAppButton   = dynamic(() => import("@/app/components/WhatsAppButton"),   { ssr: false });
const BackToTop        = dynamic(() => import("@/app/components/BackToTop"),        { ssr: false });
const SearchModal      = dynamic(() => import("@/app/components/SearchModal"),      { ssr: false });
const CookieBanner     = dynamic(() => import("@/app/components/CookieBanner"),     { ssr: false });
const WelcomePopup     = dynamic(() => import("@/app/components/WelcomePopup"),     { ssr: false });
const TabTitleEffect   = dynamic(() => import("@/app/components/TabTitleEffect"),   { ssr: false });
const KonamiEgg        = dynamic(() => import("@/app/components/KonamiEgg"),        { ssr: false });

export default function ClientOnlyComponents() {
  return (
    <>
      <CustomCursor />
      <MouseTrail />
      <SocialProofNotif />
      <WhatsAppButton />
      <BackToTop />
      <SearchModal />
      <CookieBanner />
      <WelcomePopup />
      <TabTitleEffect />
      <KonamiEgg />
    </>
  );
}
