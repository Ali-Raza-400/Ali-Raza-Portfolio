import { Navbar, Footer } from "@/components/layout";
import { Hero, Skills, Experience, Projects, Contact } from "@/components/sections";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Background gradient mesh */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: "var(--gradient-mesh)" }}
        aria-hidden="true"
      />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />

        <Skills />

        <div className="section-divider max-w-6xl mx-auto" />

        <Experience />

        <div className="section-divider max-w-6xl mx-auto" />

        <Projects />

        <div className="section-divider max-w-6xl mx-auto" />

        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
