import Head from "next/head";
import AboutSection from "../Components/AboutSection";
import ContactSection from "../Components/ContactSection";
import ExperienceSection from "../Components/ExperienceSection";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import HeroSection from "../Components/HeroSection";
import ProjectsSection from "../Components/ProjectsSection";
import TechnologiesSection from "../Components/TechnologiesSection";
import portfolioData from "../data/portfolio-data";

export default function Home() {
  const { seo, profile, education } = portfolioData;
  const origin = (seo.siteUrl || "").replace(/\/$/, "");
  const image = seo.image
    ? origin
      ? `${origin}${seo.image}`
      : seo.image
    : "";
  const pageUrl = origin || undefined;
  const sameAs = [profile.github, profile.linkedin].filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: `${profile.designation}, ${profile.role}`,
    description: seo.description,
    email: profile.email,
    telephone: profile.phone,
    worksFor: {
      "@type": "Organization",
      name: profile.company,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
    },
    sameAs,
  };
  if (pageUrl) jsonLd.url = pageUrl;

  return (
    <>
      <Head>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="author" content={profile.name} />
        {seo.keywords ? <meta name="keywords" content={seo.keywords} /> : null}
        <meta name="robots" content="index,follow" />
        <meta name="theme-color" content="#070a12" />
        {pageUrl ? <link rel="canonical" href={pageUrl} /> : null}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={seo.siteName || profile.name} />
        <meta property="og:locale" content={seo.locale || "en_IN"} />
        {pageUrl ? <meta property="og:url" content={pageUrl} /> : null}
        {image ? <meta property="og:image" content={image} /> : null}
        {image ? <meta property="og:image:alt" content={seo.imageAlt || seo.title} /> : null}
        <meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        {image ? <meta name="twitter:image" content={image} /> : null}
        {image ? <meta name="twitter:image:alt" content={seo.imageAlt || seo.title} /> : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </Head>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <TechnologiesSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
