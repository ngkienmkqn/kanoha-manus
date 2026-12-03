import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  CYBER_COMPANY,
  CYBER_ECOSYSTEM,
  CYBER_HIGHLIGHTS,
  CYBER_INDUSTRIES,
  CYBER_PORTFOLIO,
  CYBER_SERVICES,
  CYBER_STATS,
} from "@/data/cybersecurity";

const PAGE_TITLE = "KANOHA TECHNOLOGY | Secure What Matters";
const PAGE_DESCRIPTION = "Cybersecurity distribution, integration and services for a resilient digital future.";

// In-page sections, as in the KANOHA TECHNOLOGY site.
const PAGE_LINKS = [
  { id: "solutions", label: "Solutions" },
  { id: "services", label: "Services" },
  { id: "partners", label: "Partners" },
  { id: "industries", label: "Industries" },
];

const scrollTo = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const SectionHead = ({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) => (
  <div className="text-center max-w-2xl mx-auto mb-12">
    <span className="text-sm font-bold tracking-widest uppercase text-primary mb-4 block">{eyebrow}</span>
    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">{title}</h2>
    <p className="text-lg text-muted-foreground">{desc}</p>
  </div>
);

export default function Cybersecurity() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = PAGE_TITLE;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const created = !meta;
    const prevDescription = meta?.content ?? "";
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = PAGE_DESCRIPTION;

    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (created) meta?.remove();
      else if (meta) meta.content = prevDescription;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pt-20 lg:pr-[88px]">
      <div className="container py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <Link href="/services">
              <a className="text-primary font-bold tracking-widest uppercase hover:underline">Services</a>
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-bold tracking-widest uppercase">Cybersecurity</span>
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold uppercase tracking-wider">
            {PAGE_LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={scrollTo(l.id)} className="text-muted-foreground hover:text-primary transition-colors">
                {l.label}
              </a>
            ))}
            <Link href="/contact">
              <a className="text-primary hover:underline">Talk to an Expert</a>
            </Link>
          </nav>
        </div>

        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-12">
          <div>
            <span className="text-sm font-bold tracking-widest uppercase text-primary mb-4 block">Cybersecurity. Connected.</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-8 leading-tight">
              Secure What Matters. Enable What's Next.
            </h1>
            <p className="text-xl text-muted-foreground font-medium leading-relaxed mb-8">
              We bring leading cybersecurity technologies, expertise and trusted partnerships together to help
              organizations protect their digital assets and accelerate transformation.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
              <a href="#solutions" onClick={scrollTo("solutions")}>
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6">
                  Explore Solutions <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 border-primary text-primary">
                  Connect with us
                </Button>
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Provided by {CYBER_COMPANY.name}, a subsidiary of KANOHA LIMITED.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-primary/20 z-0" />
            <img
              src="/images/services/service_cybersecurity.jpg"
              alt="Cybersecurity threat monitoring"
              width={1600}
              height={893}
              className="w-full h-auto relative z-10 shadow-2xl"
            />
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {CYBER_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="flex items-start gap-4 p-6 border border-border bg-background">
              <item.icon className="w-8 h-8 text-secondary shrink-0" />
              <div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Portfolio */}
        <div id="solutions" className="scroll-mt-28 bg-muted/20 py-20 -mx-4 px-4 md:-mx-8 md:px-8 lg:mx-0 lg:px-10 lg:rounded-lg">
          <SectionHead
            eyebrow="Our portfolio"
            title="Security across your digital landscape"
            desc="Integrated security capabilities designed to address today's threats and tomorrow's challenges — from infrastructure to identities, applications and data."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CYBER_PORTFOLIO.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="flex flex-col bg-background p-8 border border-border hover:border-primary transition-colors"
              >
                <item.icon className="w-8 h-8 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground flex-1">{item.desc}</p>
                <a
                  href="#contact"
                  onClick={scrollTo("contact")}
                  className="inline-flex items-center mt-6 text-sm text-primary font-bold uppercase tracking-widest hover:underline group"
                >
                  Discover capabilities <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* What we do */}
        <div id="services" className="scroll-mt-28 py-20">
          <SectionHead
            eyebrow="What we do"
            title="More than distribution. A partner in execution."
            desc="From technology selection and design to deployment and ongoing operations, we help turn cybersecurity investments into outcomes."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {CYBER_SERVICES.map((service) => (
              <div key={service.title} className="text-center p-6 border border-border hover:border-primary transition-colors">
                <service.icon className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 mt-12">
            {CYBER_STATS.map((s) => (
              <div key={s.value} className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-lg leading-tight">{s.value}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology ecosystem */}
        <div id="partners" className="scroll-mt-28 py-16 border-t border-border">
          <p className="text-center text-sm font-bold tracking-widest uppercase text-muted-foreground mb-8">
            Technology Ecosystem · Trusted Global Innovators
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {CYBER_ECOSYSTEM.map((brand) => (
              <div
                key={brand}
                className="py-5 px-2 text-center border border-border bg-background font-bold tracking-wide text-sm sm:text-base text-primary hover:border-primary transition-colors"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div id="industries" className="scroll-mt-28 bg-muted/20 py-20 -mx-4 px-4 md:-mx-8 md:px-8 lg:mx-0 lg:px-10 lg:rounded-lg">
          <SectionHead
            eyebrow="Industry focus"
            title="Security that understands your business"
            desc="We help organizations navigate complex security requirements, operational realities and regulatory expectations."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {CYBER_INDUSTRIES.map((item) => (
              <div key={item.title} className="bg-background p-8 border border-border">
                <item.icon className="w-8 h-8 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div id="contact" className="scroll-mt-28 py-20 text-center max-w-3xl mx-auto">
          <span className="text-sm font-bold tracking-widest uppercase text-primary mb-4 block">Let's build resilience</span>
          <h2 className="text-4xl font-serif font-bold text-primary mb-6">Ready to Strengthen Your Security?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Talk to our team about your cybersecurity priorities, project requirements or partnership opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6">
                Contact Our Team
              </Button>
            </Link>
            <a href={CYBER_COMPANY.phoneHref}>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 border-primary text-primary">
                <Phone className="w-5 h-5" /> {CYBER_COMPANY.phone}
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* KANOHA TECHNOLOGY footer */}
      <footer className="bg-[#0B1120] text-white border-t border-white/10">
        <div className="container py-14">
          <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1.4fr] gap-10">
            <div>
              <p className="font-serif text-2xl font-bold tracking-tight">KANOHA TECHNOLOGY</p>
              <p className="mt-4 text-white/60 leading-relaxed max-w-sm">
                Connecting organizations with trusted cybersecurity technology, expertise and services for a more resilient
                digital future.
              </p>
              <p className="mt-4 text-sm text-white/40">A subsidiary of KANOHA LIMITED</p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-4">Explore</h4>
              <ul className="space-y-3 text-white/80">
                {[
                  ["solutions", "Solutions"],
                  ["services", "Services"],
                  ["partners", "Technology Partners"],
                  ["industries", "Industries"],
                ].map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={scrollTo(id)} className="hover:text-white transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-4">Contact</h4>
              <ul className="space-y-3 text-white/80">
                <li className="flex gap-3">
                  <Mail className="w-5 h-5 shrink-0 text-secondary" />
                  <a href={`mailto:${CYBER_COMPANY.email}`} className="hover:text-white break-all">
                    Email: {CYBER_COMPANY.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 shrink-0 text-secondary" />
                  <a href={CYBER_COMPANY.phoneHref} className="hover:text-white">
                    Phone: {CYBER_COMPANY.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 shrink-0 text-secondary" />
                  <span>{CYBER_COMPANY.address}</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:justify-between gap-2 text-sm text-white/40">
            <span>© {new Date().getFullYear()} {CYBER_COMPANY.name}. All rights reserved.</span>
            <span>Secure what matters. Enable what's next.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
