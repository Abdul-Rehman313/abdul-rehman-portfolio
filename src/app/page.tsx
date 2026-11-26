import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";
import { Services } from "@/components/sections/services";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { experience, personalInfo, projects, skillGroups } from "@/lib/data";
import { siteDescription, siteUrl } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: personalInfo.name,
      jobTitle: personalInfo.role,
      description: siteDescription,
      url: siteUrl,
      email: `mailto:${personalInfo.email}`,
      image: `${siteUrl}/icon-512.png`,
      sameAs: [personalInfo.github, personalInfo.linkedin],
      worksFor: { "@type": "Organization", name: experience[0].company },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Pir Mehr Ali Shah Arid Agriculture University",
      },
      knowsAbout: skillGroups.flatMap((group) => group.skills),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${personalInfo.name} Portfolio`,
      description: siteDescription,
      author: { "@id": `${siteUrl}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: project.url,
          image: `${siteUrl}${project.images.desktop}`,
          creator: { "@id": `${siteUrl}/#person` },
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechMarquee />
        <About />
        <Projects />
        <Services />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
