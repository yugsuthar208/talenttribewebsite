import { Metadata } from "next";
import ServicesList from "@/components/services/ServicesList";

export const metadata: Metadata = {
  title: "Services | TalentTribe",
  description: "Comprehensive digital growth services including web development, AI automation, SEO, social media, design, and video editing.",
};

const services = [
  {
    id: "web",
    num: "01",
    category: "Development",
    title: "Web Development",
    desc: "We build blazingly fast, SEO-optimized, and conversion-focused websites using modern stacks like React and Next.js. Whether it's a landing page, an e-commerce platform, or a custom web application, we ensure a premium digital presence.",
    features: ['Business Websites', 'Landing Pages', 'Custom Web Apps', 'E-commerce Platforms'],
    image: "/images/services/service_web_dev_new_1782119856690.png",
    accent: "bg-brand-ink/5"
  },
  {
    id: "ai",
    num: "02",
    category: "Automation",
    title: "AI Automation",
    desc: "Reclaim your time by automating repetitive tasks. We implement intelligent workflows using tools like n8n and OpenAI, integrating AI chatbots, automated lead generation, and seamless CRM synchronization.",
    features: ['Workflow Automation', 'Lead Generation Systems', 'AI Chatbots', 'CRM Integration'],
    image: "/images/services/service_ai_auto_new_1782119869236.png",
    accent: "bg-brand-secondary/10" // Sage
  },
  {
    id: "seo",
    num: "03",
    category: "Growth",
    title: "SEO & Growth",
    desc: "We don't just build websites; we make sure people find them. Our technical and on-page SEO strategies are designed to help your business rank higher on Google, driving organic traffic directly to your offers.",
    features: ['Technical SEO Audits', 'On-Page Optimization', 'Local SEO', 'AI-Driven Content Strategy'],
    image: "/images/services/service_seo_new_1782119882730.png",
    accent: "bg-brand-ink/5"
  },
  {
    id: "social",
    num: "04",
    category: "Marketing",
    title: "Social Media Management",
    desc: "Strategic content planning and brand growth across key platforms. We handle Instagram management, Reels planning, and overarching brand strategy so you can focus on running your business.",
    features: ['Content Strategy', 'Instagram Management', 'Reels Planning', 'Audience Growth'],
    image: "/images/services/service_social_new_1782119904106.png",
    accent: "bg-brand-ink/5"
  },
  {
    id: "design",
    num: "05",
    category: "Branding",
    title: "Graphic Design",
    desc: "Visuals that command attention. We design premium social media posts, advertising banners, and cohesive brand assets that elevate your company's perceived value and trustworthiness.",
    features: ['Brand Assets', 'Social Media Graphics', 'Ad Creatives', 'Marketing Collateral'],
    image: "/images/services/service_design_new_1782119916993.png",
    accent: "bg-brand-ink/5"
  },
  {
    id: "video",
    num: "06",
    category: "Content",
    title: "Video Editing",
    desc: "Engaging short-form content and high-retention promotional videos. We transform raw footage into highly polished Reels and YouTube videos designed for maximum reach and conversion.",
    features: ['Short Form Content', 'Reels & TikToks', 'YouTube Editing', 'Promotional Videos'],
    image: "/images/services/service_video_new_1782119929706.png",
    accent: "bg-brand-primary/10" // Terracotta
  },
  {
    id: "thumbnail",
    num: "07",
    category: "Creative",
    title: "Poster & Thumbnail Design",
    desc: "We design click-triggering YouTube thumbnails and high-impact digital posters engineered to stand out in crowded feeds. Increase your click-through rates and build brand consistency across platforms.",
    features: ['YouTube Thumbnails', 'Social Media Posters', 'Banner Graphics', 'CTR Optimization'],
    image: "/images/services/service_thumbnail_new_1782119951104.png",
    accent: "bg-brand-secondary/10" // Sage
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 bg-brand-base">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Centered Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-24">
          <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-brand-base border border-brand-ink/10 shadow-sm">
            Service Capabilities
          </div>
          <h1 className="font-display text-5xl md:text-8xl tracking-tighter text-brand-ink mb-8 leading-[0.95]">
            <span className="font-light">Engineering</span><br/>
            <span className="font-black italic">capabilities.</span>
          </h1>
          <p className="text-xl text-brand-ink/70 leading-relaxed">
            We combine cutting-edge technology, creative design, and AI automation to deliver end-to-end growth solutions for modern businesses.
          </p>
        </div>

        <ServicesList services={services} />
      </div>
    </div>
  );
}
