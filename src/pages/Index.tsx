import React, { useState, useRef, useContext, createContext } from "react";
import GetQuoteForm from "@/components/GetQuoteForm";
import aboutPlumbingImg from "@/assets/about-plumbing.jpeg";
import productSupplyImg from "@/assets/product-supply.jpeg";
import logoImg from "@/assets/logo.jpeg";
import { motion, useInView } from "framer-motion";
import {
  Building2, Wrench, Package, Phone, ChevronRight,
  Droplets, Flame, PipetteIcon, Cog, Truck, CheckCircle2,
  Target, Eye, Award, Globe, Factory, Hospital, Building, Landmark,
  Mail, MapPin, ArrowRight
} from "lucide-react";

const tabs = [
  { id: "about", label: "About Us", icon: Building2, color: "bg-blue/10 text-blue" },
  { id: "services", label: "Our Services", icon: Wrench, color: "bg-orange/10 text-orange" },
  { id: "products", label: "Products / Supply", icon: Package, color: "bg-teal/10 text-teal" },
  { id: "why-us", label: "Why Choose Us", icon: Award, color: "bg-violet/10 text-violet" },
  { id: "contact", label: "Contact", icon: Phone, color: "bg-emerald/10 text-emerald" },
];

const ScrollContext = createContext<React.RefObject<HTMLDivElement> | null>(null);

const pageComponents: Record<string, React.FC> = {
  about: AboutPage,
  services: ServicesPage,
  products: ProductsPage,
  "why-us": WhyUsPage,
  contact: ContactPage,
};

const ContentCheck = () => {
  const [activeTab, setActiveTab] = useState("about");
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const ActivePage = pageComponents[activeTab];

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Header */}
      <header className="flex items-center justify-between px-6 h-32 shrink-0 border-b border-border bg-card">
        <div className="flex items-center gap-4">
          <img src={logoImg} alt="NexFlow Engineering Logo" className="h-[10rem] w-[10rem]" />
          <div>
            <span className="text-[44px] font-bold text-foreground tracking-tight">
              NEXFLOW ENGINEERING
            </span>
            <p className="text-[25px] text-muted-foreground tracking-wide">
              Excellence in Plumbing & MEP Solution
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => { setShowQuoteForm(true); scrollRef.current?.scrollTo({ top: 0 }); }} className="px-5 py-2.5 rounded-lg text-[13px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/25 transition-all">Get a Quote</motion.button>
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => { setShowQuoteForm(false); setActiveTab("contact"); scrollRef.current?.scrollTo({ top: 0 }); }} className="px-5 py-2.5 rounded-lg text-[13px] font-semibold bg-card text-foreground border border-border hover:bg-secondary transition-all">Contact Us</motion.button>
        </div>
      </header>

      {/* Sticky Tab Navigation */}
      <nav className="flex items-center gap-2 px-6 h-14 border-b border-border bg-card shrink-0 sticky top-0 z-20">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`relative flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Content - Single active page */}
      <main ref={scrollRef} className="flex-1 overflow-y-auto bg-secondary/30 relative">
        {/* Animated floating background shapes */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-primary/5 blur-3xl animate-float-slow" />
          <div className="absolute top-[40%] right-[5%] w-96 h-96 rounded-full bg-teal/5 blur-3xl animate-float-medium" />
          <div className="absolute bottom-[20%] left-[20%] w-80 h-80 rounded-full bg-violet/5 blur-3xl animate-float-fast" />
          <div className="absolute top-[60%] right-[30%] w-64 h-64 rounded-full bg-orange/5 blur-3xl animate-float-slow" style={{ animationDelay: '5s' }} />
          <div className="absolute top-[10%] right-[40%] w-48 h-48 rounded-full bg-emerald/5 blur-3xl animate-float-medium" style={{ animationDelay: '3s' }} />
          <div className="absolute bottom-[40%] left-[60%] w-56 h-56 rounded-full bg-rose/5 blur-3xl animate-float-fast" style={{ animationDelay: '7s' }} />
        </div>
        <ScrollContext.Provider value={scrollRef}>
          {showQuoteForm ? (
            <motion.div
              key="quote-form"
              className="relative z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <GetQuoteForm onBack={() => setShowQuoteForm(false)} />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              className="relative z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <ActivePage />
              <ReadyToStartCTA onContact={() => setActiveTab("contact")} onQuote={() => { setShowQuoteForm(true); scrollRef.current?.scrollTo({ top: 0 }); }} />
            </motion.div>
          )}
        </ScrollContext.Provider>
      </main>
    </div>
  );
};

/* ═══════════ ABOUT US ═══════════ */
function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-10 space-y-8">
      {/* Hero Banner */}
      <section className="rounded-xl bg-gradient-to-r from-primary to-blue p-8 text-primary-foreground">
        <SectionLabel light>Company Overview</SectionLabel>
        <h1 className="text-page-title mt-2 mb-3">End-to-End Engineering Excellence</h1>
        <p className="text-[14px] leading-relaxed opacity-90 max-w-3xl">
          At NEXFLOW ENGINEERING, we are committed to delivering end-to-end engineering
          excellence in plumbing, firefighting, and MEP solutions across industrial and
          commercial sectors.
        </p>
      </section>

      {/* Plumbing Systems Comparison */}
      <div className="surface-card p-6 overflow-hidden">
        <h3 className="text-[15px] font-semibold text-foreground mb-1">Traditional vs Advanced Plumbing</h3>
        <p className="text-[12px] text-muted-foreground mb-4">See how NexFlow's advanced systems outperform traditional plumbing infrastructure.</p>
        <div className="rounded-lg overflow-hidden border border-border">
          <img
            src={aboutPlumbingImg}
            alt="Comparison of Traditional Plumbing System versus Advanced NexFlow Plumbing System with smart controls, leak sensors, and pressure boosters"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      </div>

      <div className="surface-card p-6 space-y-3">
        <p className="text-[14px] text-foreground leading-relaxed">
          We are one of the trusted consultants and contractors specializing in high-value
          (HYV) pipeline installations, offering seamless execution from city-to-city
          infrastructure projects. Our expertise lies in handling complex, large-scale
          pipeline networks with precision, efficiency, and uncompromised quality.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed">
          With a strong foundation in engineering and project management, we provide
          complete MEP (Mechanical, Electrical & Plumbing) solutions under one roof—ensuring
          integrated planning, execution, and delivery for our clients.
        </p>
      </div>

      <StaggerGrid className="grid grid-cols-2 gap-5">
        <StaggerCard>
          <ColorCard title="What We Do" icon={Wrench} color="blue">
            <BulletList items={[
              "Industrial & Commercial Plumbing Solutions",
              "Firefighting System Design & Execution",
              "High-Value Pipeline Installations (HYV Lines)",
              "Long-Distance Pipeline Projects (City-to-City)",
              "Complete MEP Services & Turnkey Solutions",
            ]} />
          </ColorCard>
        </StaggerCard>
        <StaggerCard>
          <ColorCard title="Our Strength" icon={Award} color="emerald">
            <CheckList items={[
              "Expertise in Large-Scale Infrastructure Projects",
              "End-to-End Project Execution",
              "Skilled Engineering & Technical Team",
              "Quality, Safety & Compliance Driven Approach",
              "Timely Delivery with Cost Efficiency",
            ]} />
          </ColorCard>
        </StaggerCard>
      </StaggerGrid>

      <StaggerGrid className="grid grid-cols-2 gap-5">
        <StaggerCard>
          <ColorCard title="Our Vision" icon={Eye} color="violet">
            <p className="text-[13px] text-foreground leading-relaxed">
              To become a leading engineering solutions provider in India, recognized for
              delivering innovative, reliable, and large-scale infrastructure solutions.
            </p>
          </ColorCard>
        </StaggerCard>
        <StaggerCard>
          <ColorCard title="Our Mission" icon={Target} color="orange">
            <p className="text-[13px] text-foreground leading-relaxed">
              To provide high-quality, cost-effective, and sustainable engineering services,
              ensuring client satisfaction through precision, performance, and professionalism.
            </p>
          </ColorCard>
        </StaggerCard>
      </StaggerGrid>

      <section className="surface-card p-6 border-l-4 border-l-primary">
        <h3 className="text-[15px] font-semibold text-foreground mb-2">About Snapshot</h3>
        <p className="text-[13px] text-muted-foreground leading-relaxed">
          NEXFLOW ENGINEERING is a leading plumbing and firefighting consultant, contractor,
          importer, and supplier specializing in high-value pipeline installations (HYV lines)
          and advanced piping solutions. We provide complete MEP solutions under one roof,
          along with imported, high-quality piping materials, ensuring reliability, durability,
          and global standards in every project.
        </p>
      </section>
    </div>
  );
}

/* ═══════════ SERVICES ═══════════ */
function ServicesPage() {
  const services = [
    { icon: Droplets, title: "Plumbing Solutions", color: "blue",
      desc: "Complete plumbing system design, installation, and maintenance for industrial and commercial projects.",
      features: ["Water supply & distribution systems", "Drainage & sewage systems", "High-pressure pipeline installation", "Custom-engineered solutions"] },
    { icon: Flame, title: "Firefighting Systems", color: "rose",
      desc: "Advanced firefighting system design and execution, ensuring maximum safety and compliance.",
      features: ["Fire hydrant systems", "Sprinkler systems", "Fire alarm integration", "Safety audits & compliance"] },
    { icon: PipetteIcon, title: "High-Value Pipeline Projects", color: "teal",
      desc: "Large-scale pipeline infrastructure projects, including city-to-city and state-to-state installations.",
      features: ["Long-distance pipeline execution", "Industrial pipeline networks", "High-capacity fluid transport systems", "Turnkey project delivery"] },
    { icon: Cog, title: "MEP Solutions", color: "violet",
      desc: "Integrated MEP solutions under one roof, ensuring seamless coordination and execution.",
      features: ["Mechanical systems", "Electrical infrastructure", "Plumbing integration", "Energy-efficient solutions"] },
    { icon: Truck, title: "Turnkey Contracting", color: "orange",
      desc: "From planning to execution, we deliver complete turnkey engineering solutions.",
      features: ["Project planning & design", "Procurement & installation", "Testing & commissioning", "Maintenance support"] },
    { icon: Globe, title: "Advanced Piping Import & Supply", color: "emerald",
      desc: "Trusted importer and supplier of advanced piping systems with globally sourced materials.",
      features: ["PVC, CPVC, UPVC Pipes & Fittings", "HDPE & Industrial Pipelines", "Firefighting Pipes & Components", "Valves, Flanges & Connectors"] },
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 py-10 space-y-8">
      <section className="rounded-xl bg-gradient-to-r from-orange to-rose p-8 text-primary-foreground">
        <SectionLabel light>Engineering Services</SectionLabel>
        <h1 className="text-page-title mt-2 mb-2">Our Engineering Services</h1>
        <p className="text-[14px] leading-relaxed opacity-90 max-w-3xl">
          Comprehensive plumbing, firefighting, and MEP services tailored for industrial
          and commercial requirements, designed for efficiency, durability, and compliance.
        </p>
      </section>

      <StaggerGrid className="grid grid-cols-2 gap-5">
        {services.map((svc, i) => (
          <StaggerCard key={svc.title}>
            <ServiceCard index={i + 1} {...svc} />
          </StaggerCard>
        ))}
      </StaggerGrid>
    </div>
  );
}

function ServiceCard({ icon: Icon, title, desc, features, color, index }: {
  icon: React.ElementType; title: string; desc: string; features: string[]; color: string; index: number;
}) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue/10 text-blue border-blue/20",
    rose: "bg-rose/10 text-rose border-rose/20",
    teal: "bg-teal/10 text-teal border-teal/20",
    violet: "bg-violet/10 text-violet border-violet/20",
    orange: "bg-orange/10 text-orange border-orange/20",
    emerald: "bg-emerald/10 text-emerald border-emerald/20",
  };
  const iconBg = colorMap[color] || colorMap.blue;
  const [bg, text] = iconBg.split(" ");

  return (
    <motion.div
      className="surface-card p-5 flex flex-col gap-3 transition-all duration-200"
      whileHover={{ y: -2 }}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
          <Icon className={`h-5 w-5 ${text}`} />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-muted-foreground">{String(index).padStart(2, "0")}</span>
            <h3 className="text-[14px] font-semibold text-foreground">{title}</h3>
          </div>
          <p className="text-[12px] text-muted-foreground leading-relaxed mt-1">{desc}</p>
        </div>
      </div>
      <div className="ml-[52px] space-y-1.5">
        {features.map((f) => (
          <div key={f} className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${bg}`} />
            <span className="text-[12px] text-foreground">{f}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ═══════════ PRODUCTS ═══════════ */
function ProductsPage() {
  const products = [
    { title: "PVC / CPVC / UPVC Pipes", desc: "High-quality thermoplastic pipes for plumbing and industrial use", color: "blue" },
    { title: "HDPE & Industrial Pipelines", desc: "Durable polyethylene pipes for heavy-duty applications", color: "teal" },
    { title: "Firefighting Pipes & Fittings", desc: "Certified pipes and components for fire protection systems", color: "rose" },
    { title: "Valves, Joints & Accessories", desc: "Complete range of flow control and connection hardware", color: "violet" },
    { title: "Custom Bulk Supply", desc: "Tailored procurement for large-scale infrastructure projects", color: "orange" },
  ];

  const applications = [
    { icon: Building2, title: "Residential", items: ["Water supply systems", "Bathroom & kitchen plumbing", "Hot & cold water lines"], color: "blue" },
    { icon: Building, title: "Commercial", items: ["MEP piping systems", "Firefighting pipelines", "HVAC piping"], color: "teal" },
    { icon: Factory, title: "Industrial", items: ["Process pipelines", "Chemical & fluid transport", "High-pressure systems"], color: "orange" },
    { icon: Landmark, title: "Infrastructure", items: ["City-to-city pipeline projects", "State-wide networks", "Bulk fluid transport"], color: "violet" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 py-10 space-y-8">
      <section className="rounded-xl bg-gradient-to-r from-teal to-emerald p-8 text-primary-foreground">
        <SectionLabel light>Import & Supply</SectionLabel>
        <h1 className="text-page-title mt-2 mb-2">Piping Import & Supply</h1>
        <p className="text-[14px] leading-relaxed opacity-90">
          Global Quality. Local Execution. Premium-grade piping materials and components
          for industrial and commercial applications.
        </p>
      </section>

      <div className="surface-card p-5 overflow-hidden">
        <h3 className="text-[15px] font-semibold text-foreground mb-1">Piping Installation Methods</h3>
        <p className="text-[12px] text-muted-foreground mb-3">Comparing Solvent, Fusion & Crimping techniques — merits and considerations.</p>
        <div className="rounded-lg overflow-hidden border border-border max-w-4xl mx-auto">
          <img src={productSupplyImg} alt="Comparison of Solvent, Fusion, and Crimping piping installation methods with merits and demerits" className="w-full h-auto object-cover" loading="lazy" />
        </div>
      </div>

      <StaggerGrid className="space-y-3">
        {products.map((cat) => {
          const dotColor: Record<string, string> = { blue: "bg-blue", teal: "bg-teal", rose: "bg-rose", violet: "bg-violet", orange: "bg-orange" };
          return (
            <StaggerCard key={cat.title}>
              <motion.div
                className="surface-card p-4 flex items-center justify-between group cursor-pointer"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${dotColor[cat.color]}`} />
                  <div>
                    <h3 className="text-[14px] font-medium text-foreground">{cat.title}</h3>
                    <p className="text-[12px] text-muted-foreground">{cat.desc}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.div>
            </StaggerCard>
          );
        })}
      </StaggerGrid>

      <ColorCard title="We Ensure" icon={CheckCircle2} color="emerald">
        <CheckList items={[
          "International Quality Standards",
          "Competitive Pricing",
          "Reliable Logistics & Delivery",
          "Bulk Supply Capability",
        ]} />
      </ColorCard>

      <StaggerGrid className="grid grid-cols-2 gap-5">
        {applications.map((app) => {
          const Icon = app.icon;
          const bgMap: Record<string, string> = { blue: "bg-blue/10", teal: "bg-teal/10", orange: "bg-orange/10", violet: "bg-violet/10" };
          const txtMap: Record<string, string> = { blue: "text-blue", teal: "text-teal", orange: "text-orange", violet: "text-violet" };
          return (
            <StaggerCard key={app.title}>
              <div className="surface-card p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-lg ${bgMap[app.color]} flex items-center justify-center`}>
                    <Icon className={`h-4 w-4 ${txtMap[app.color]}`} />
                  </div>
                  <h3 className="text-[14px] font-semibold text-foreground">{app.title}</h3>
                </div>
                <div className="space-y-1.5 ml-12">
                  {app.items.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <ChevronRight className="h-3 w-3 text-muted-foreground shrink-0" />
                      <span className="text-[12px] text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerCard>
          );
        })}
      </StaggerGrid>

      <ColorCard title="Why Our Piping Solutions Stand Out" icon={Award} color="teal">
        <CheckList items={[
          "Complete Range from Basic to Advanced Materials",
          "Imported & Premium Quality Products",
          "Latest Fusion & Solvent-Free Technologies",
          "Suitable for All Applications (Home to Mega Projects)",
          "Strong Supply Chain & Bulk Availability",
        ]} />
      </ColorCard>
    </div>
  );
}

/* ═══════════ WHY CHOOSE US ═══════════ */
function WhyUsPage() {
  const industries = [
    { icon: Factory, label: "Manufacturing & Industrial", color: "orange" },
    { icon: Building, label: "Commercial Complexes", color: "blue" },
    { icon: Building2, label: "IT Parks & Offices", color: "violet" },
    { icon: Hospital, label: "Hospitals & Institutions", color: "rose" },
    { icon: Landmark, label: "Infrastructure Projects", color: "teal" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 py-10 space-y-8">
      <section className="rounded-xl bg-gradient-to-r from-violet to-primary p-8 text-primary-foreground">
        <SectionLabel light>Why Nexflow</SectionLabel>
        <h1 className="text-page-title mt-2 mb-3">Why Choose NEXFLOW ENGINEERING</h1>
        <p className="text-[14px] leading-relaxed opacity-90 max-w-3xl">
          We don't just execute projects — we build infrastructure that lasts. Our approach
          combines technical expertise, strategic planning, and execution excellence.
        </p>
      </section>

      <StaggerGrid className="grid grid-cols-2 gap-5">
        <StaggerCard>
          <ColorCard title="Core Advantages" icon={CheckCircle2} color="blue">
            <CheckList items={[
              "End-to-End Engineering Solutions",
              "Expertise in Large-Scale Projects",
              "Skilled Technical Team",
              "On-Time Project Delivery",
              "Quality & Safety Focused",
            ]} />
          </ColorCard>
        </StaggerCard>
        <StaggerCard>
          <ColorCard title="Unique Position" icon={Award} color="violet">
            <CheckList items={[
              "Consultant + Contractor + Supplier under one roof",
              "Access to Imported Premium Materials",
              "Expertise in Large-Scale Pipeline Projects",
              "Cost-Effective Procurement",
              "Faster Project Execution",
            ]} />
          </ColorCard>
        </StaggerCard>
      </StaggerGrid>

      <section className="space-y-3">
        <h3 className="text-[15px] font-semibold text-foreground px-1">Industries We Serve</h3>
        <StaggerGrid className="grid grid-cols-5 gap-3">
          {industries.map((ind) => {
            const Icon = ind.icon;
            const bgMap: Record<string, string> = { orange: "bg-orange/10", blue: "bg-blue/10", violet: "bg-violet/10", rose: "bg-rose/10", teal: "bg-teal/10" };
            const txtMap: Record<string, string> = { orange: "text-orange", blue: "text-blue", violet: "text-violet", rose: "text-rose", teal: "text-teal" };
            return (
              <StaggerCard key={ind.label}>
                <div className="surface-card p-4 flex flex-col items-center gap-3 text-center">
                  <div className={`w-11 h-11 rounded-xl ${bgMap[ind.color]} flex items-center justify-center`}>
                    <Icon className={`h-5 w-5 ${txtMap[ind.color]}`} />
                  </div>
                  <span className="text-[12px] font-medium text-foreground leading-tight">{ind.label}</span>
                </div>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </section>

      <div className="surface-card p-6 border-l-4 border-l-primary">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="h-4 w-4 text-primary" />
          <h3 className="text-[15px] font-semibold text-foreground">Project Reach</h3>
        </div>
        <p className="text-[13px] text-muted-foreground leading-relaxed">
          We handle projects across multiple cities and states, ensuring seamless
          execution of large pipeline networks and MEP systems.
        </p>
      </div>

      <section className="surface-card p-6">
        <h3 className="text-[15px] font-semibold text-foreground mb-3">Industry Recognition</h3>
        <div className="flex flex-wrap gap-2">
          {[
            "Leading plumbing contractors in India",
            "Trusted firefighting system experts",
            "Pipeline installation specialists",
            "Complete MEP service provider",
            "Industrial engineering solutions",
            "Piping material suppliers",
          ].map((kw) => (
            <span key={kw} className="px-3 py-1.5 rounded-full bg-primary/8 text-[12px] text-primary font-medium border border-primary/15">
              {kw}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ═══════════ CONTACT ═══════════ */
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = "Enter a valid email";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    else if (!/^[+]?[\d\s()-]{7,15}$/.test(form.phone.trim())) errs.phone = "Enter a valid phone";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-10 space-y-8">
      <section className="rounded-xl bg-gradient-to-r from-emerald to-teal p-8 text-primary-foreground">
        <SectionLabel light>Get In Touch</SectionLabel>
        <h1 className="text-page-title mt-2 mb-3">Looking for Reliable Engineering Solutions?</h1>
        <p className="text-[14px] leading-relaxed opacity-90">
          Partner with NEXFLOW ENGINEERING for scalable, efficient, and future-ready infrastructure.
        </p>
      </section>

      <StaggerGrid className="grid grid-cols-3 gap-5">
        <StaggerCard><ContactCard icon={Phone} title="Phone" value="+91 98433 05054" sub="Mon–Sat, 9 AM – 6 PM" color="blue" /></StaggerCard>
        <StaggerCard><ContactCard icon={Mail} title="Email" value="nexflowengineering1@outlook.com" sub="We respond within 24 hours" color="teal" /></StaggerCard>
        <StaggerCard><ContactCard icon={MapPin} title="Office" value="Koundampalayam" sub="Coimbatore, Tamil Nadu 641030" color="orange" /></StaggerCard>
      </StaggerGrid>

      {/* Contact Form */}
      <section className="surface-card rounded-xl p-8 max-w-2xl mx-auto w-full">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <div className="w-14 h-14 rounded-full bg-success/15 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-7 w-7 text-success" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Thank you, {form.name}!</h3>
            <p className="text-[13px] text-muted-foreground mb-5">
              We've received your details and will reach out to you shortly.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "" }); }}
              className="px-5 py-2.5 rounded-lg text-[13px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h3 className="text-lg font-bold text-foreground">Send Us a Message</h3>
              <p className="text-[13px] text-muted-foreground mt-1">Fill in your details and we'll get back to you.</p>
            </div>

            <div className="space-y-4">
              <FormInput
                icon={Building2}
                label="Customer Name *"
                placeholder="Your full name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                error={errors.name}
              />
              <FormInput
                icon={Mail}
                label="Email ID *"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                error={errors.email}
              />
              <FormInput
                icon={Phone}
                label="Phone Number *"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                error={errors.phone}
              />
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-[13px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/25 transition-all"
            >
              <ArrowRight className="h-4 w-4" />
              Submit
            </motion.button>
          </form>
        )}
      </section>
    </div>
  );
}

function FormInput({
  icon: Icon, label, value, onChange, error, type = "text", placeholder,
}: {
  icon: React.ElementType; label: string; value: string; onChange: (v: string) => void;
  error?: string; type?: string; placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-xs font-medium text-foreground">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary ${
          error ? "border-destructive" : "border-border"
        }`}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ContactCard({ icon: Icon, title, value, sub, color }: {
  icon: React.ElementType; title: string; value: string; sub: string; color: string;
}) {
  const bgMap: Record<string, string> = { blue: "bg-blue/10", teal: "bg-teal/10", orange: "bg-orange/10" };
  const txtMap: Record<string, string> = { blue: "text-blue", teal: "text-teal", orange: "text-orange" };
  return (
    <div className="surface-card p-5">
      <div className={`w-11 h-11 rounded-xl ${bgMap[color]} flex items-center justify-center mb-4`}>
        <Icon className={`h-5 w-5 ${txtMap[color]}`} />
      </div>
      <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">{title}</p>
      <p className="text-[15px] font-semibold text-foreground mt-1">{value}</p>
      <p className="text-[12px] text-muted-foreground mt-1">{sub}</p>
    </div>
  );
}

function FadeInSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRoot = useContext(ScrollContext);
  const isInView = useInView(ref, { once: false, margin: "-80px", root: scrollRoot as React.RefObject<Element> });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

function StaggerGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRoot = useContext(ScrollContext);
  const isInView = useInView(ref, { once: false, margin: "-60px", root: scrollRoot as React.RefObject<Element> });
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

function StaggerCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}

/* ═══════════ READY TO START CTA ═══════════ */
function ReadyToStartCTA({ onContact, onQuote }: { onContact: () => void; onQuote: () => void }) {
  return (
    <div className="max-w-7xl mx-auto px-8 pb-10">
      <motion.section
        className="surface-card p-8 text-center rounded-xl border-t-2 border-t-primary"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: false, margin: "-40px" }}
      >
        <h2 className="text-page-title text-foreground mb-2">Ready to Start Your Project?</h2>
        <p className="text-[14px] text-muted-foreground mb-6 max-w-xl mx-auto">
          Get a detailed quote for your plumbing, firefighting, or MEP project today.
          Partner with NEXFLOW for reliable, scalable infrastructure.
        </p>
        <div className="flex items-center justify-center gap-3">
          <motion.button whileTap={{ scale: 0.97 }} onClick={onQuote} className="px-5 py-2.5 rounded-lg text-[13px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/25 transition-all">Get a Quote</motion.button>
        </div>
      </motion.section>
    </div>
  );
}

/* ═══════════ SHARED ═══════════ */
function SectionLabel({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`text-[11px] font-semibold uppercase tracking-widest ${light ? "opacity-80" : "text-primary"}`}>
      {children}
    </span>
  );
}

function ColorCard({ title, icon: Icon, children, color }: {
  title: string; icon: React.ElementType; children: React.ReactNode; color: string;
}) {
  const bgMap: Record<string, string> = { blue: "bg-blue/10", emerald: "bg-emerald/10", violet: "bg-violet/10", orange: "bg-orange/10", teal: "bg-teal/10", rose: "bg-rose/10" };
  const txtMap: Record<string, string> = { blue: "text-blue", emerald: "text-emerald", violet: "text-violet", orange: "text-orange", teal: "text-teal", rose: "text-rose" };
  const borderMap: Record<string, string> = { blue: "border-t-blue", emerald: "border-t-emerald", violet: "border-t-violet", orange: "border-t-orange", teal: "border-t-teal", rose: "border-t-rose" };

  return (
    <div className={`surface-card p-5 border-t-2 ${borderMap[color]}`}>
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-8 h-8 rounded-lg ${bgMap[color]} flex items-center justify-center`}>
          <Icon className={`h-4 w-4 ${txtMap[color]}`} />
        </div>
        <h3 className="text-[14px] font-semibold text-foreground">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item} className="flex items-center gap-2">
          <ChevronRight className="h-3 w-3 text-primary shrink-0" />
          <span className="text-[13px] text-foreground">{item}</span>
        </div>
      ))}
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item} className="flex items-center gap-2">
          <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
          <span className="text-[13px] text-foreground">{item}</span>
        </div>
      ))}
    </div>
  );
}

function ActionButton({ label, variant }: { label: string; variant: "primary" | "outline" }) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-all duration-200 ${
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/25"
          : "bg-card text-foreground border border-border hover:bg-secondary"
      }`}
    >
      {label}
    </motion.button>
  );
}

export default ContentCheck;
