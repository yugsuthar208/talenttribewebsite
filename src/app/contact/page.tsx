"use client";

import { useState } from "react";
import { PaperPlaneTilt, CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Web Development",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Simulate network delay for backend integration (e.g. Firebase/Supabase)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form submitted successfully:", formData);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "Web Development",
        message: ""
      });
    } catch (error) {
      console.error("Submission error", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-[100dvh] flex items-center bg-brand-base">
      <div className="mx-auto max-w-7xl px-6 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left: Copy */}
          <div className="max-w-xl">
            <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-brand-neutral border border-brand-ink/5">
              Let&apos;s Connect
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight text-brand-ink mb-6 leading-[1.05]">
              Ready to <span className="text-brand-primary italic">scale</span> your operations?
            </h1>
            <p className="text-xl text-brand-ink/70 leading-relaxed mb-10">
              Fill out the form below to discuss how we can help you build a high-performance website, implement AI automations, or scale your brand.
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="font-display font-semibold text-brand-ink mb-1">Email Us</h4>
                <a href="mailto:hello@talenttribe.agency" className="text-brand-ink/70 hover:text-brand-primary transition-colors">
                  hello@talenttribe.agency
                </a>
              </div>
              <div>
                <h4 className="font-display font-semibold text-brand-ink mb-1">Location</h4>
                <p className="text-brand-ink/70">Remote First • Global Operations</p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-brand-neutral rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-brand-primary/5 border border-brand-ink/5">
            
            {submitStatus === "success" ? (
              <div className="flex flex-col items-center justify-center text-center py-16 h-full min-h-[400px] animate-in fade-in zoom-in duration-500">
                <CheckCircle size={64} weight="fill" className="text-brand-secondary mb-6" />
                <h3 className="font-display text-3xl font-bold text-brand-ink mb-4">Message Sent!</h3>
                <p className="text-brand-ink/70 text-lg">
                  Thank you for reaching out. Our team will get back to you within 24-48 hours.
                </p>
                <button 
                  onClick={() => setSubmitStatus("idle")}
                  className="mt-8 btn-secondary bg-brand-base text-brand-ink hover:bg-brand-ink hover:text-brand-base"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 flex flex-col min-h-[400px]">
                {submitStatus === "error" && (
                  <div className="p-4 rounded-xl bg-red-50 text-red-600 flex items-center gap-3 text-sm font-medium">
                    <WarningCircle size={20} weight="fill" />
                    Failed to send message. Please try again.
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-brand-ink">Full Name *</label>
                    <input 
                      required
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/10 bg-brand-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-brand-ink">Email Address *</label>
                    <input 
                      required
                      type="email" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/10 bg-brand-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-medium text-brand-ink">Company</label>
                    <input 
                      type="text" 
                      id="company" 
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/10 bg-brand-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
                      placeholder="Acme Corp"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium text-brand-ink">Interested In</label>
                    <select 
                      id="service" 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/10 bg-brand-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all appearance-none"
                    >
                      <option>Web Development</option>
                      <option>AI Automation</option>
                      <option>SEO & Growth</option>
                      <option>Social Media Strategy</option>
                      <option>Design & Video</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 flex-1">
                  <label htmlFor="message" className="text-sm font-medium text-brand-ink">Project Details *</label>
                  <textarea 
                    required
                    id="message" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-brand-ink/10 bg-brand-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all resize-none"
                    placeholder="Tell us about your goals..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full btn-primary py-4 text-base mt-auto disabled:opacity-70 disabled:cursor-not-allowed group bg-brand-ink text-brand-base hover:bg-brand-primary"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Message
                      <PaperPlaneTilt weight="fill" className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  )}
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
