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
import type { Float } from "@/components/chapters/ChapterOpener";

// Dashly's real screens drifting through the Work opener, nearest fastest.
// They keep clear of the room number (top left) and the line (bottom left).
const WORK_FLOATS: Float[] = [
  { src: "/dashly/app-dashboard.webp", w: 1268, h: 748, label: "Dashly · the portfolio dashboard", box: "left-[17vw] top-[16vh] w-[24vw]", phone: "max-[760px]:left-[30vw] max-[760px]:top-[18vh] max-[760px]:w-[52vw]", depth: 1, tilt: -3, at: 0.12 },
  { src: "/dashly/app-sense.webp", w: 1065, h: 700, label: "Dashly · a project scored by Sense", box: "right-[4vw] top-[52vh] w-[22vw]", phone: "max-[760px]:right-[4vw] max-[760px]:top-[50vh] max-[760px]:w-[48vw]", depth: 0.75, tilt: 2.5, at: 0.22 },
  { src: "/dashly/app-npv.webp", w: 1130, h: 795, label: "Dashly · the NPV calculator", box: "left-[50vw] top-[70vh] w-[17vw]", depth: 0.55, tilt: -1.5, at: 0.34 },
];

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
          floats={WORK_FLOATS}
        />
        <section data-anno="<section> · Flagship, WorkStack (position: sticky), AlsoBuilt" className="relative px-page pt-[clamp(40px,8vh,100px)] pb-[clamp(90px,14vh,160px)]">
          <Flagship />
          <WorkStack />
          <AlsoBuilt />
        </section>
        <ChapterOpener id="skills" numeral="II" word="Skills" line="What I'm good at, and where each claim came from." statue={STATUES.apollo} />
        <Claims />
        <Background />
        <References />
        <ChapterOpener id="method" numeral="III" word="Method" line="Four rules I'd defend in any code review." statue={STATUES.athena} />
        {/* room III is paper: the sheet rises over the dark, then the moss footer over it */}
        <PaperEdge from="#0a0a0b" to="#ebe6d8" seed={1} />
        <Method />
        <PaperEdge from="#ebe6d8" to="#283526" seed={4} />
      </main>
      <Footer />
    </>
  );
}
