import { notFound } from "next/navigation";
import ProjectClient from "./ProjectClient";

// 1. IL NOSTRO MINI-DATABASE
const PROJECTS_DB = {
  "cnext-rebranding": {
    title: "C.NEXT Corporate Rebranding",
    category: "Digital Rebrand, Agentic AI Workflow & Ecosystem Platform",
    websiteUrl: "https://cnexthub.com",
    heroImage: "https://assets.gabrielmihali.com/image601.webp",
    seqImage1: "https://assets.gabrielmihali.com/image602.webp",
    seqImage2: "https://assets.gabrielmihali.com/image603.webp",
    preGridImage: "https://assets.gabrielmihali.com/image604.webp",
    gridImageLeft: "https://assets.gabrielmihali.com/image605-left.webp",
    gridImageRight: "https://assets.gabrielmihali.com/image605-right.webp",
    intro: "Four years after building C.NEXT's first digital foundation, I led the complete evolution of its corporate website to reflect a bolder brand identity and a much larger innovation ecosystem. Moving away from legacy page builders, I orchestrated an agentic and generative AI-assisted workflow—connecting visual prototyping, WordPress MCP, and automated quality audits—to launch a fast, editorial-grade platform built to scale across C.NEXT's national hubs.",
    client: "C.NEXT S.p.A. Società Benefit",
    role: "Lead Web Architect & Digital Strategy Lead",
    year: "2026",
    challenge: "A growing innovation network cannot afford a slow, rigid website. The previous portal carried the weight of a legacy builder, making visual consistency hard to maintain and slowing down everyday publishing. At the same time, migrating a live corporate platform meant protecting years of organic SEO authority, keeping daily CRM-to-newsletter operations uninterrupted for roughly 15,000 contacts, and turning a static list of companies into a structured, value-generating database.",
    objective: "Reimagine the entire digital experience around the new Brand Manual while giving the internal team effortless publishing autonomy. Alongside a cleaner, faster WordPress architecture, a core objective was designing a modular authentication system for the company network: offering public visitors a curated preview of C.NEXT's ecosystem, while unlocking the full directory of over 100 companies and core competencies—complete with detailed profiles, direct contacts, and multi-criteria filtering—exclusively for registered users.",
    results: "Launched a fully rebuilt 19-page corporate platform, a zero-code editorial magazine engine, and a custom member-gated company directory complete with in-page registration, dedicated login portal, and real-time AJAX filtering. By combining agentic AI orchestration with automated auditing, I validated 36 clean 301 SEO redirects at 100% accuracy (distilled from 270 legacy URLs) and audited over 100 company profiles prior to go-live—turning a high-risk migration into a controlled, high-impact digital leap.",
    marqueeText: "• DIGITAL REBRANDING • AGENTIC AI WORKFLOWS • GENERATIVE AI • MODULAR AUTH SYSTEM • ZERO-LOSS SEO MIGRATION"
  },
  "faotto-imbiancatura": {
    title: "Faotto Imbiancatura",
    category: "Brand Storytelling, Astro Architecture & Interactive UX",
    websiteUrl: "https://faotto-imbiancatura.com",
    heroImage: "https://assets.gabrielmihali.com/image701.webp",
    seqImage1: "https://assets.gabrielmihali.com/image702.webp",
    seqImage2: "https://assets.gabrielmihali.com/image703.webp",
    preGridImage: "https://assets.gabrielmihali.com/image704.webp",
    gridImageLeft: "https://assets.gabrielmihali.com/image705.webp",
    gridImageRight: "https://assets.gabrielmihali.com/image706.webp",
    intro: "How do you translate over 60 years of artisanal painting craftsmanship into a digital experience that feels both timeless and unexpectedly modern? For Faotto, a family-run Italian company serving residential and industrial clients, I designed and built a bespoke static website from the ground up—blending editorial visual storytelling, an agentic AI-accelerated development workflow, and a playful interactive twist that lets visitors experience the brand's craft firsthand.",
    client: "Faotto Imbiancatura e Verniciatura",
    role: "Digital Architect & Frontend Developer",
    year: "2026",
    challenge: "Traditional local businesses often settle for generic templates that fail to convey real quality and trust. Faotto needed a sharp, high-contrast digital presence faithful to custom editorial mockups, backed by a secure, fast, and rock-solid Cloudflare architecture capable of serving rich photography and a full-screen Hero video smoothly on mobile—without heavy CMS overhead, intrusive cookie banners, or any disruption to the active courtesy page already live on the domain.",
    objective: "Craft a lightweight, zero-bloat web platform using Astro, TypeScript, and Cloudflare's edge infrastructure (Workers and R2), built to be GDPR-compliant by design with self-hosted typography and zero third-party trackers. Beyond clear service discovery and frictionless quote requests, the goal was to replace forgettable corporate fillers with a signature interactive feature that genuinely reflects the client's identity.",
    results: "Launched a fast, 6-page static showcase shipping roughly 13.6 kB of gzipped JavaScript across the entire site, paired with a 15-photo asymmetric Bento gallery and a custom HTML5 Canvas painting wall—complete with realistic flat brushstrokes, subtle paint drips, a persistent paintbrush cursor, and real-time wall coverage tracking. Powered by an agentic and generative AI workflow from initial scaffolding to iterative visual refinement, the project proved how modern edge architecture can turn an artisanal heritage into a standout digital brand.",
    marqueeText: "• AGENTIC AI ENGINEERING • ASTRO STATIC ARCHITECTURE • CLOUDFLARE EDGE & R2 • GDPR BY DESIGN • INTERACTIVE CANVAS UX"
  },
  "cnext-hub": {
    title: "C.NEXT Corporate Hub",
    category: "Custom WordPress Architecture and AI-Assisted Development",
    websiteUrl: "https://cnexthub.com",
    heroImage: "https://assets.gabrielmihali.com/image100.webp",
    seqImage1: "https://assets.gabrielmihali.com/image102.webp",
    seqImage2: "https://assets.gabrielmihali.com/image103.webp",
    preGridImage: "https://assets.gabrielmihali.com/image104.webp",
    gridImageLeft: "https://assets.gabrielmihali.com/image105.webp",
    gridImageRight: "https://assets.gabrielmihali.com/image106.webp",
    intro: "C.NEXT Corporate Hub is the digital cornerstone of the company. My mission was to engineer a complex, highly customized web architecture from the ground up. By blending advanced AI-assisted coding for custom plugins with a tailored, 'dummy-friendly' WordPress backend, I delivered a scalable platform that bridges high-level technical requirements with everyday operational ease.",
    client: "C.NEXT Spa",
    role: "Lead Web Architect and Developer",
    year: "2021",
    challenge: "Build a scalable corporate portal from scratch while bypassing the heavy limitations of standard page builders. The crucial technical hurdle was creating a completely foolproof, customized backend environment allowing non-technical staff to manage complex content without breaking the frontend layout.",
    objective: "Develop a robust WordPress architecture utilizing custom plugins and AI-assisted coding (LLMs) to accelerate feature deployment. Design a seamless, intuitive backend UI tailored for the marketing and editorial teams.",
    results: "Delivered a highly scalable and stable main portal. The custom 'dummy-proof' backend drastically reduced content management errors by the internal team, while AI-driven code refactoring minimized bug resolution times and accelerated the rollout of custom functionalities.",
    marqueeText: "• CUSTOM WORDPRESS ARCHITECTURE • AI-ASSISTED DEVELOPMENT • DUMMY-PROOF BACKEND • SCALABLE SOLUTIONS • LOGIC-DRIVEN FRAMEWORKS"
  },
  "cnext-system": {
    title: "C.NEXT Digital Ecosystem",
    category: "Platform Scaling and Data Analytics",
    websiteUrl: "#",
    heroImage: "https://assets.gabrielmihali.com/image201-head.webp", 
    seqImage1: "https://assets.gabrielmihali.com/image202.webp",
    seqImage2: "https://assets.gabrielmihali.com/image203.webp",
    preGridImage: "https://assets.gabrielmihali.com/image204.webp",
    gridImageLeft: "https://assets.gabrielmihali.com/image205.webp",
    gridImageRight: "https://assets.gabrielmihali.com/image206.webp",
    intro: "Scaling a successful digital architecture requires more than just cloning a website; it demands a unified strategy for performance and tracking. For the C.NEXT ecosystem, I deployed multiple subdomains focusing purely on data accuracy and extreme optimization. By implementing rigorous GA4 tracking and prioritizing Core Web Vitals, I transformed these satellite sites into highly measurable, lightning-fast marketing assets.",
    client: "C.NEXT Ivrea and C.NEXT Piceno",
    role: "Web Master and Digital Analyst",
    year: "2022 - Present",
    challenge: "Replicate the core architecture across multiple subdomains while maintaining peak technical performance. The main goal was to establish a unified, granular tracking system across the entire ecosystem to map user journeys and measure campaign effectiveness precisely.",
    objective: "Deploy new ecosystem nodes optimizing for Core Web Vitals and Technical SEO. Implement an advanced Google Analytics 4 (GA4) and Google Tag Manager setup to track cross-domain conversions and provide actionable data for the marketing department.",
    results: "Successfully launched the subdomains with top-tier PageSpeed scores. The deep data analysis and reliable conversion tracking directly guided the optimization of corporate email marketing campaigns, achieving outstanding results: a 52% Open Rate and a 3.2% Click-Through Rate (CTR).",
    marqueeText: "• ADVANCED GA4 TRACKING • CORE WEB VITALS • TECHNICAL SEO • CONVERSION RATE OPTIMIZATION • PERFORMANCE SCALING"
  },
  "streamyard": {
    title: "Technical Direction and Live Streaming Events",
    category: "Broadcast Architecture and Post-Event Marketing",
    websiteUrl: "#",
    heroImage: "https://assets.gabrielmihali.com/image301.webp",
    seqImage1: "https://assets.gabrielmihali.com/image302.webp",
    seqImage2: "https://assets.gabrielmihali.com/image303.webp",
    preGridImage: "https://assets.gabrielmihali.com/image304.webp",
    gridImageLeft: "https://assets.gabrielmihali.com/image305.webp",
    gridImageRight: "https://assets.gabrielmihali.com/image306.webp",
    intro: "Managing over 35 high-stakes live events with top-tier Italian entrepreneurs requires more than just pressing 'Go Live'. It demands flawless real-time execution, strict brand consistency, and seamless stakeholder management. By taking full ownership of the StreamYard broadcasting architecture, I bridged the gap between technical direction and digital marketing, ensuring a premium experience from the first guest invite to the final follow-up email.",
    client: "C.NEXT Spa ecosystem",
    role: "Technical Director & Streaming Architect",
    year: "2021-present",
    challenge: "Orchestrating 35+ high-profile webinars requiring flawless real-time technical execution without a dedicated broadcast team. The core challenge was managing the entire event lifecycle simultaneously: coordinating VIP guests, synchronizing private live streams with public YouTube VODs, and troubleshooting live technical issues under extreme pressure.",
    objective: "Deliver broadcast-quality live streams by heavily customizing the StreamYard studio to match the corporate brand identity. Seamlessly manage guest onboarding, real-time comment moderation, multimedia presentation flows, and post-webinar engagement through automated follow-up campaigns.",
    results: "Successfully directed over 35 zero-downtime live events, establishing a highly professional digital and authoritative presence for the Hub. The end-to-end management—from technical setup to post-event lead nurturing—resulted in a flawless VIP guest experience and maximized audience retention across both live and on-demand formats.",
    marqueeText: "• REAL-TIME BROADCASTING • VIP STAKEHOLDER MANAGEMENT • ZERO-DOWNTIME OPERATIONS • TECHNICAL DIRECTION • POST-EVENT ANALYTICS"
  },
  "custom-b2b-platform": {
    title: "Full-Stack WordPress Development (Staging Environment)",
    category: "Custom Web Architecture",
    websiteUrl: "#",
    heroImage: "https://assets.gabrielmihali.com/image401.webp",
    seqImage1: "https://assets.gabrielmihali.com/image402.webp",
    seqImage2: "https://assets.gabrielmihali.com/image403.webp",
    preGridImage: "https://assets.gabrielmihali.com/image404.webp",
    gridImageLeft: "https://assets.gabrielmihali.com/image405.webp",
    gridImageRight: "https://assets.gabrielmihali.com/image406.webp",
    intro: "Not all digital architectures reach the public domain, but the technical execution remains a testament to foundational skills. Developed entirely from a blank canvas, this unreleased corporate portal serves as a comprehensive showcase of from-scratch web development. Deployed to a fully functional staging environment, it highlights my ability to engineer a complete, custom WordPress infrastructure independently.",
    client: "ComoNExT Innovation Hub",
    role: "Lead Web Developer and Solutions Architect",
    year: "2021-2022",
    challenge: "Building a highly customized, robust web architecture from absolute scratch. The challenge was translating complex corporate requirements into a tangible, fully functional digital environment without relying on pre-existing frameworks, ensuring the platform was production-ready from a technical standpoint.",
    objective: "Deliver a complete, scalable WordPress portal to the staging phase. Focus heavily on clean backend configuration, custom front-end development, and setting up a secure, dummy-proof management environment for future stakeholders.",
    results: "Successfully engineered and delivered the fully functional platform to the staging environment. While corporate strategic shifts kept the project internal, the resulting architecture stands as a fully operational benchmark of custom development, UI execution, and structural web engineering.",
    marqueeText: "• FROM-SCRATCH DEVELOPMENT • STAGING ENVIRONMENT • CUSTOM ARCHITECTURE • FRONT-END EXECUTION • CONFIDENTIAL PROJECT"
  },
  "multi-hub-automation": {
    title: "Multi-Hub CRM and DEM Automation",
    category: "System Integration and Marketing email Automation",
    websiteUrl: "#",
    heroImage: "https://assets.gabrielmihali.com/image501.webp",
    seqImage1: "https://assets.gabrielmihali.com/image502.webp",
    seqImage2: "https://assets.gabrielmihali.com/image503.webp",
    preGridImage: "https://assets.gabrielmihali.com/image504.webp",
    gridImageLeft: "https://assets.gabrielmihali.com/image505.webp",
    gridImageRight: "https://assets.gabrielmihali.com/image506.webp",
    intro: "A highly efficient digital ecosystem requires seamless communication—not just between software systems, but between the people using them. Acting as the critical bridge between hardcore backend developers, external software agencies, and non-technical corporate teams, I spearheaded the integration between a custom corporate Intranet (CRM) and the WordPress marketing infrastructure (MailPoet). My role wasn't to write the code, but to architect the logic, define the processes, and deliver a foolproof system for targeted corporate communications.",
    client: "C.NEXT ecosystem",
    role: "Technical Project Manager and Integration Lead",
    year: "2024",
    challenge: "Managing a complex database of 13,000+ contacts across 30 dynamic lists for C.NEXT's ecosystem hubs. The core technical and organizational hurdle was bridging the gap between the IT developers managing the CRM endpoints and the marketing team, ensuring data synchronized perfectly into WordPress without causing server bloat or requiring constant IT intervention.",
    objective: "Architect a fully automated, dummy-proof data flow. I was tasked with defining the business logic and categorization rules (company size, stakeholder type, specific interests) to ensure that whenever a non-technical colleague inputted a contact into the Intranet, it automatically populated the correct targeted list in MailPoet for immediate use.",
    results: "Successfully deployed a unified marketing automation pipeline. The system now autonomously segments 13,000+ contacts based on complex business logic, empowering the marketing team to independently create ad-hoc segments and execute highly targeted DEM campaigns with zero technical friction or IT dependency.",
    marqueeText: "• SYSTEM INTEGRATION • TECHNICAL PROJECT MANAGEMENT • CRM TO MAILPOET • DATA ARCHITECTURE • CROSS-FUNCTIONAL LEADERSHIP"
  },
};

const PROJECT_ORDER = ["faotto-imbiancatura", "cnext-rebranding", "cnext-hub", "streamyard", "cnext-system", "multi-hub-automation", "custom-b2b-platform"];

// 2. LA MAGIA: Genera le pagine in modo statico al momento del build (SSG)
export function generateStaticParams() {
  return PROJECT_ORDER.map((slug) => ({
    slug: slug,
  }));
}

// 3. LA PAGINA SERVER: Prende i dati e li passa al componente visivo
// Aggiunto "async" e "Promise" per Next.js 15+
export default async function ProjectDetailServer({ params }: { params: Promise<{ slug: string }> }) {
  // Aggiunto "await" per aspettare che lo slug sia pronto
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  
  const project = PROJECTS_DB[slug as keyof typeof PROJECTS_DB];

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center pt-32">
        <h1 className="text-4xl font-medium mb-4">Work in progress</h1>
        <p className="text-white/60 mb-8">This project case study is coming soon.</p>
        <a href="/portfolio" className="text-white/80 hover:text-white underline">← Back to Portfolio</a>
      </div>
    );
  }

  const currentIndex = PROJECT_ORDER.indexOf(slug);
  const prevSlug = currentIndex > 0 ? PROJECT_ORDER[currentIndex - 1] : PROJECT_ORDER[PROJECT_ORDER.length - 1];
  const nextSlug = currentIndex < PROJECT_ORDER.length - 1 ? PROJECT_ORDER[currentIndex + 1] : PROJECT_ORDER[0];

  return <ProjectClient project={project} prevSlug={prevSlug} nextSlug={nextSlug} />;
}