import Loader from "@/components/Loader";
import LoaderDrawing from "@/components/LoaderDrawing";
import ScrollUI from "@/components/ScrollUI";
import Grain from "@/components/Grain";
import ContextCursor from "@/components/ContextCursor";
import CommandPalette from "@/components/CommandPalette";
import Toast from "@/components/Toast";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Ledger from "@/components/Ledger";
import Flagship from "@/components/Flagship";
import WorkStack from "@/components/WorkStack";
import AlsoBuilt from "@/components/AlsoBuilt";
import Claims from "@/components/Claims";
import Background from "@/components/Background";
import Method from "@/components/Method";
import Footer from "@/components/Footer";
import Workbench from "@/components/marginalia/Workbench";
import References from "@/components/marginalia/References";
import ChapterOpener from "@/components/chapters/ChapterOpener";
import PaperEdge from "@/components/chapters/PaperEdge";
import { STATUES } from "@/content/statues";

export default function Home() {
  return (
    <>
      <Loader>
        <LoaderDrawing />
      </Loader>
      <Grain />
      <ContextCursor />
      <CommandPalette />
      <Toast />
      <ScrollUI />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Workbench />
        <Ledger />
        {/* each room opens with a full-screen scene, then its content */}
        <ChapterOpener
          id="work"
          numeral="I"
          word="Work"
          line="Two in production, and the rest of the work behind them."
          statue={STATUES.hercules}
          atmosphere="dust"
        />
        <section data-anno="<section> · Flagship, WorkStack (position: sticky), AlsoBuilt" className="relative px-page pt-[clamp(40px,8vh,100px)] pb-[clamp(90px,14vh,160px)]">
          <Flagship />
          <WorkStack />
          <AlsoBuilt />
        </section>
        <ChapterOpener id="skills" numeral="II" word="Skills" line="What I'm good at, and where each claim came from." statue={STATUES.apollo} atmosphere="stars" />
        <Claims />
        <Background />
        <References />
        <ChapterOpener id="method" numeral="III" word="Method" line="Four rules I'd defend in any code review." statue={STATUES.athena} atmosphere="hatch" />
        {/* room III is paper: the sheet rises over the dark, then the moss footer over it */}
        <PaperEdge from="#0a0a0b" to="#ebe6d8" seed={1} />
        <Method />
        <PaperEdge from="#ebe6d8" to="#283526" seed={4} />
      </main>
      <Footer />
    </>
  );
}
