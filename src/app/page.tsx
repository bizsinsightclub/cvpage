import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Writing } from "@/components/sections/Writing";
import { Fragments } from "@/components/sections/Fragments";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Awards } from "@/components/sections/Awards";

const sectionStyle = {
  marginTop: "var(--space-section-y, 160px)",
};

export default function Home() {
  return (
    <>
      <Nav />
      <main
        style={{
          maxWidth: "var(--container-max, 1280px)",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 64px)",
        }}
      >
        <Hero />
        <div style={sectionStyle}><Projects /></div>
        <div style={sectionStyle}><Writing /></div>
        <div style={sectionStyle}><Fragments /></div>
        <div style={sectionStyle}><Experience /></div>
        <div style={sectionStyle}><Education /></div>
        <div style={sectionStyle}><Awards /></div>
        <Footer />
      </main>
    </>
  );
}
