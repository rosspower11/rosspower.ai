import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Family } from "@/components/home/Family";
import { Find } from "@/components/home/Find";
import { Hero } from "@/components/home/Hero";
import { Speaking } from "@/components/home/Speaking";
import { Voices } from "@/components/home/Voices";
import { WhatIDo } from "@/components/home/WhatIDo";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeGraph } from "@/lib/structured-data";

/** The one-page site: who Ross is, everything he does and who it is for, then speaking, about and contact. */
export default function HomePage() {
  return (
    <>
      <JsonLd data={homeGraph} />
      <Hero />
      <WhatIDo />
      <Speaking />
      <About />
      <Voices />
      <Contact />
      <Find />
      <Family />
    </>
  );
}
