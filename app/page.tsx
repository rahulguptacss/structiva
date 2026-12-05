import type { ReactNode } from "react";
import Topbar from "../components/sections/Topbar";
import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Stats from "../components/sections/Stats";
import Programs from "../components/sections/Programs";
import Achievements from "../components/sections/Achievements";
import Gallery from "../components/sections/Gallery";
import StudentLife from "../components/sections/StudentLife";
import Contact from "../components/sections/Contact";
import Admission from "../components/sections/Admission";
import Footer from "../components/sections/Footer";
import BackToTop from "../components/ui/BackToTop";
import { common, pages, sections } from "../components/types";

const sectionMap: Record<string, ReactNode> = {
  Hero: <Hero data={sections.hero} />,
  About: <About data={sections.about} />,
  Stats: <Stats data={sections.stats} />,
  Programs: <Programs data={sections.programs} />,
  Achievements: <Achievements data={sections.achievements} />,
  Gallery: <Gallery data={sections.gallery} />,
  StudentLife: <StudentLife data={sections.life} />,
  Contact: <Contact data={sections.contact} />,
  Admission: <Admission data={sections.admission} />,
};

export const metadata = {
  title: pages.home.metadata.title,
  description: pages.home.metadata.description,
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f3f7fd] text-[#16325c]">
      <Topbar data={common.Topbar} />
      <Header data={common.Header} />
      <main className="flex-1">
        {pages.home.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
      <BackToTop data={common.BackToTop} />
    </div>
  );
}
