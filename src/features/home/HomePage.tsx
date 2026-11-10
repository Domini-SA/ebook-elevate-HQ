import { RideDoors } from '@/shared/design-system';
import { useElevator, useFloorSections } from '@/shared/motion/elevator';
import { FloorPanel } from '@/shell/FloorPanel';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Directory } from './sections/Directory';
import { Hero } from './sections/Hero';
import { Faq, Fare, Who } from './sections/Offer';
import { Sample } from './sections/Sample';

// Ordem do 04: G lobby · 2 directory (pick your floor) · 4 sample · 7 who it's for · 10 fare · PH FAQ.
export function HomePage() {
  useFloorSections();
  const { doors } = useElevator();
  return (
    <>
      <main id="content">
        <Hero />
        <Directory />
        <Sample />
        <Who />
        <Fare />
        <Faq />
      </main>
      {/* O painel vem depois do conteúdo na ordem de leitura (07, Acessibilidade). */}
      <FloorPanel />
      <StickyBuyBar />
      <RideDoors doors={doors} />
    </>
  );
}
