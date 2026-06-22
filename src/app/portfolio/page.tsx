import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Portfolio | TalentTribe",
  description: "Explore our portfolio of premium web applications, automated systems, and brand designs.",
};

const projects = [
  {
    title: "Fintech Dashboard UI",
    category: "Web Application",
    desc: "A clean, data-dense financial dashboard built with React and Tailwind CSS, featuring interactive Chart.js visualizations.",
    image: "/images/portfolio/portfolio_fintech_1782056560347.png"
  },
  {
    title: "AI CRM Automation",
    category: "Automation",
    desc: "An automated lead qualification workflow using n8n and OpenAI, routing leads instantly to sales channels.",
    image: "/images/portfolio/portfolio_crm_1782056571747.png"
  },
  {
    title: "E-Commerce Experience",
    category: "E-Commerce",
    desc: "A high-conversion e-commerce storefront with GSAP scroll animations, optimized for mobile performance.",
    image: "/images/portfolio/portfolio_ecommerce_1782056586657.png"
  },
  {
    title: "SaaS Landing Page",
    category: "Web Development",
    desc: "A premium marketing site for a B2B SaaS product, utilizing React Three Fiber for interactive 3D hero elements.",
    image: "/images/portfolio/portfolio_saas_1782056600666.png"
  },
  {
    title: "Real Estate Portal",
    category: "Web Application",
    desc: "A luxury property listing platform with advanced map filtering and seamless image gallery transitions.",
    image: "/images/portfolio/portfolio_realestate_1782056612081.png"
  },
  {
    title: "Social Media Campaign",
    category: "Design & Video",
    desc: "A 30-day multi-platform content strategy including custom motion graphics and reel editing.",
    image: "/images/portfolio/portfolio_social_1782056626080.png"
  }
];

export default function PortfolioPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="mx-auto max-w-7xl px-6">
        
        <header className="mb-20 max-w-3xl">
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-brand-gray-dark mb-6">
            Selected <span className="text-brand-blue-accent italic">Works</span>.
          </h1>
          <p className="text-xl text-brand-gray-dark/70 leading-relaxed">
            A curated showcase of our technical capabilities and design expertise. All projects below are concept representations of our structural quality.
          </p>
        </header>

        {/* Categories / Filters could go here */}
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          {["All", "Web Development", "Automation", "Design"].map((filter, i) => (
            <button 
              key={filter} 
              className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${i === 0 ? 'bg-brand-gray-dark text-white' : 'bg-brand-gray-light text-brand-gray-dark hover:bg-brand-gray-dark/10'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className="portfolio-card group cursor-pointer flex flex-col transition-all duration-500 hover:-translate-y-1.5"
              data-cursor-color={project.category.toLowerCase().includes("automation") ? "secondary" : "primary"}
            >
              <div className="rounded-[2rem] p-4 bg-brand-gray-light/30 aspect-[4/3] mb-6 overflow-hidden relative border border-brand-gray-dark/5">
                <div className="w-full h-full relative rounded-xl overflow-hidden shadow-sm transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03] group-hover:shadow-xl">
                  <Image 
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-xl"></div>
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-xl font-bold text-brand-gray-dark group-hover:text-brand-blue-accent transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs uppercase tracking-wider text-brand-gray-dark/40 font-semibold mt-1">
                    {project.category.split(' ')[0]}
                  </span>
                </div>
                <p className="text-brand-gray-dark/60 text-sm leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
