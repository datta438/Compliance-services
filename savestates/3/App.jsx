import React, { useState } from 'react';
import { 
  ShieldCheck, 
  User, 
  Building2, 
  Globe2, 
  Check, 
  ArrowRight, 
  ChevronDown,
  Menu,
  X,
  Clock,
  Zap,
  Heart,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    title: "Individuals & Professionals",
    subtitle: "Salaried | Freelancers | Consultants | Investors",
    icon: <User className="w-8 h-8" />,
    accent: "teal",
    items: [
      "Income Tax Compliance & Filings",
      "TDS Deduction & Deposit",
      "Professional Tax Registration",
      "GST Compliance (when applicable)"
    ]
  },
  {
    title: "Businesses & Organisations",
    subtitle: "Startups | Companies | Firms | HUFs",
    icon: <Building2 className="w-8 h-8" />,
    accent: "amber",
    prominent: true,
    items: [
      "GST Compliance & Returns",
      "TDS / TCS Compliance",
      "Labour Law Compliance (PF, ESI, Labour Licence)",
      "ROC & Company Law Filings",
      "Secretarial & Statutory Compliance"
    ]
  },
  {
    title: "NRIs & International",
    subtitle: "Non-Resident Indians | Cross-border matters",
    icon: <Globe2 className="w-8 h-8" />,
    accent: "teal",
    items: [
      "FEMA & Foreign Remittance Compliance",
      "NRI Tax & Regulatory Filings",
      "Cross-border Reporting Requirements"
    ]
  }
];

const benefits = [
  { title: "Consistency", icon: <Clock />, desc: "Steady filings with no last-minute scrambling." },
  { title: "Clarity", icon: <Search />, desc: "Updates and guidance in plain language." },
  { title: "Care", icon: <Heart />, desc: "Attention to details across your scope." },
  { title: "Support", icon: <Zap />, desc: "Help when questions come up." }
];

const steps = [
  { n: "01", t: "Review", d: "We understand your current requirements and documents." },
  { n: "02", t: "Plan", d: "We map scope, deadlines, and the right workflow." },
  { n: "03", t: "File", d: "Timely submissions with careful checks." },
  { n: "04", t: "Support", d: "Ongoing guidance when changes happen." }
];

const faqs = [
  { q: "How do we get started?", a: "You share your current compliance requirements and documents. We then review gaps and outline a clear, calm plan for ongoing filings." },
  { q: "Do you help with deadlines and tracking?", a: "Yes. We track key dates and keep your filing cadence steady, so you are not managing compliance at the last minute." },
  { q: "What documents are typically needed?", a: "Most engagements start with basic registration details and relevant filings. We’ll guide you on what’s required for your specific scope." },
  { q: "Is there ongoing support?", a: "Ongoing support is part of the engagement. You can ask questions when something changes, and we help keep your compliance aligned." }
];

const NavLink = ({ href, children }) => (
  <a href={href} className="nav-link-premium">
    {children}
  </a>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <div className="min-h-screen selection:bg-brand-teal selection:text-white font-sans overflow-x-hidden">
      {/* Premium Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-dark">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 bg-brand-accent-start rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 shadow-lg shadow-brand-accent-start/20">
              <ShieldCheck className="text-white w-7 h-7" />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-2xl font-display font-black text-white tracking-tighter">
                OTTO <span className="text-brand-accent-end uppercase">Compliance</span>
              </span>
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase">Expert Statutory Partner</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-12">
            <NavLink href="#services">Services</NavLink>
            <NavLink href="#why-us">Why Us</NavLink>
            <NavLink href="#process">Process</NavLink>
            <NavLink href="#faq">FAQ</NavLink>
            <button className="px-8 py-3 rounded-full border border-brand-accent-start/20 text-white text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all duration-300">
              Get Compliance Support
            </button>
          </div>

          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="fixed inset-0 top-24 bg-brand-bg-end p-8 z-40 lg:hidden"
            >
              <div className="flex flex-col gap-8">
                <a href="#services" className="text-4xl font-black text-white" onClick={() => setIsMenuOpen(false)}>Services</a>
                <a href="#why-us" className="text-4xl font-black text-white" onClick={() => setIsMenuOpen(false)}>Why Us</a>
                <a href="#process" className="text-4xl font-black text-white" onClick={() => setIsMenuOpen(false)}>Process</a>
                <a href="#faq" className="text-4xl font-black text-white" onClick={() => setIsMenuOpen(false)}>FAQ</a>
                <button className="btn-premium w-full text-base">Get Compliance Support</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Bold Hero Section */}
        <section className="relative min-h-screen flex items-center px-8 pt-24 pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
            <div className="absolute top-40 right-0 w-[50rem] h-[50rem] bg-brand-accent-start/10 rounded-full blur-[180px] opacity-40" />
            <div className="absolute bottom-40 left-0 w-[50rem] h-[50rem] bg-brand-accent-end/10 rounded-full blur-[180px] opacity-20" />
          </div>

          <div className="max-w-6xl mx-auto w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-brand-teal-light text-[10px] font-black tracking-[0.2em] uppercase mb-12"
            >
              <Check className="w-4 h-4" />
              Trusted Compliance Partner
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-7xl md:text-[10rem] font-display font-black text-white tracking-tighter mb-12 leading-[0.85] text-glow-white"
            >
              Compliance <br />
              <span className="text-brand-accent-end">Made Simple.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-3xl text-brand-text-muted mb-16 max-w-3xl leading-relaxed font-medium"
            >
              Stay fully compliant. Avoid penalties. Focus on your growth while we handle the complexities of statutory requirements.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <button className="btn-premium group flex items-center gap-4">
                Get Compliance Support
                <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* Spacious Services Section */}
        <section id="services" className="px-8 py-48 relative bg-black/30">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32">
              <div className="max-w-3xl">
                <h2 className="text-5xl md:text-8xl mb-8 font-black tracking-tighter text-white leading-none">Services We <br />Provide</h2>
                <p className="text-brand-text-muted text-xl md:text-2xl font-medium max-w-xl">
                  Choose who you are. We’ll keep you compliant and stress-free.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-20 h-1 bg-brand-accent-start" />
                <div className="w-10 h-1 bg-brand-accent-end opacity-30" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {services.map((svc, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className={`card-elite flex flex-col ${svc.prominent ? 'ring-2 ring-brand-accent-start/30 scale-105 z-10' : ''}`}
                >
                  <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-10 shadow-2xl ${svc.accent === 'teal' ? 'bg-brand-accent-start/10 text-brand-accent-start' : 'bg-brand-accent-end/20 text-brand-accent-start'}`}>
                    {svc.icon}
                  </div>
                  <h3 className="text-3xl md:text-4xl mb-4 font-black">{svc.title}</h3>
                  <p className="text-brand-text-on-card/40 text-xs font-black uppercase tracking-widest mb-12 leading-relaxed">{svc.subtitle}</p>
                  
                  <ul className="space-y-6 mb-16 flex-grow">
                    {svc.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-5 group/item">
                        <div className={`mt-1 h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 ${svc.accent === 'teal' ? 'bg-brand-accent-start/10 text-brand-accent-start' : 'bg-brand-accent-end/20 text-brand-accent-start'}`}>
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-base font-bold text-brand-text-on-card/80 transition-colors leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button className={`w-full py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 border ${svc.accent === 'teal' ? 'border-brand-accent-start/30 hover:bg-brand-accent-start hover:text-white text-brand-accent-start' : 'border-brand-accent-end/30 hover:bg-brand-accent-end hover:text-white text-brand-accent-start'}`}>
                    Request This Service
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <section id="why-us" className="px-8 py-48">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-32 items-center">
              <div>
                <h2 className="text-5xl md:text-8xl mb-12 font-black tracking-tighter text-white leading-[0.85]">Why <br />Compliance Should <br />Feel <span className="text-brand-accent-end italic">Calm.</span></h2>
                <p className="text-xl md:text-2xl text-brand-text-muted mb-16 leading-relaxed font-medium max-w-xl">
                  Compliance isn't just about avoiding fines; it's about peace of mind. Our approach focuses on clarity and care.
                </p>
                <div className="grid sm:grid-cols-2 gap-8">
                  {benefits.map((benefit, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ y: -10 }}
                      className="p-10 bg-brand-card rounded-4xl border border-black/5 shadow-2xl text-brand-text-on-card"
                    >
                      <div className="text-brand-accent-start mb-6">
                        {React.cloneElement(benefit.icon, { size: 32 })}
                      </div>
                      <h4 className="text-xl mb-3 font-black">{benefit.title}</h4>
                      <p className="text-sm text-brand-text-on-card/60 font-bold leading-relaxed">{benefit.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-20 bg-brand-accent-start/10 rounded-full -z-10 blur-[120px]" />
                <div className="rounded-[4rem] bg-gradient-to-br from-brand-card to-brand-bg-end p-20 text-white relative overflow-hidden anti-gravity border border-white/10 shadow-premium">
                  <div className="absolute -top-10 -right-10 p-12 opacity-[0.05]">
                    <ShieldCheck size={200} />
                  </div>
                  <h3 className="text-5xl md:text-6xl text-white mb-12 leading-tight font-black tracking-tight">Expert monitoring.<br />Timely filings.<br />Support to reduce <br /><span className="text-brand-accent-end">penalty risk.</span></h3>
                  <div className="flex items-center gap-8">
                    <div className="text-brand-accent-end text-xs font-black tracking-[0.4em] uppercase">
                      Our Elite Promise
                    </div>
                    <div className="flex-1 h-[1px] bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Refined Process Section */}
        <section id="process" className="px-8 py-48 bg-brand-card rounded-[6rem] mx-8 border border-black/5 relative overflow-hidden text-brand-text-on-card shadow-2xl">
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-brand-accent-start/5 rounded-full blur-[150px]" />
          <div className="max-w-7xl mx-auto relative">
            <div className="text-center mb-32">
              <h2 className="text-5xl md:text-9xl text-brand-text-on-card mb-8 font-black tracking-tighter uppercase italic">Stress-Free</h2>
              <p className="text-brand-text-on-card/40 text-2xl max-w-2xl mx-auto font-black tracking-widest uppercase">
                Optimized Workflow for Professionals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
              {steps.map((step, idx) => (
                <div key={idx} className="relative group">
                  <div className="text-brand-accent-start text-8xl font-display font-black mb-10 opacity-10 group-hover:opacity-100 transition-all duration-500 tracking-tighter">
                    {step.n}
                  </div>
                  <h3 className="text-3xl text-brand-text-on-card mb-6 font-black tracking-tight">{step.t}</h3>
                  <p className="text-brand-text-on-card/60 text-lg leading-relaxed font-bold">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="px-8 py-48">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-32">
              <h2 className="text-5xl md:text-9xl mb-8 font-black tracking-tighter text-white">FAQ</h2>
              <p className="text-brand-text-muted text-2xl font-black tracking-[0.2em] uppercase">
                Clarity in every answer.
              </p>
            </div>

            <div className="space-y-8">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx} 
                  className="bg-brand-card rounded-4xl border border-white/5 overflow-hidden transition-all duration-500 shadow-premium hover:border-white/20"
                >
                  <button 
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full px-12 py-10 flex items-center justify-between text-left group"
                  >
                    <span className="text-xl md:text-3xl font-black text-white group-hover:text-brand-accent-end transition-colors tracking-tight">{faq.q}</span>
                    <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-500 ${activeFaq === idx ? 'rotate-180 bg-brand-accent-end text-white border-transparent' : 'group-hover:scale-110'}`}>
                      <ChevronDown size={24} />
                    </div>
                  </button>
                  <AnimatePresence>
                    {activeFaq === idx && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-12 pb-12 text-brand-text-muted text-xl leading-relaxed font-medium border-t border-white/5 pt-10 mt-2">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Powerful CTA Section */}
        <section className="px-8 pb-48 text-center">
          <div className="max-w-7xl mx-auto bg-brand-card rounded-[6rem] p-24 md:p-32 border border-black/5 shadow-2xl text-brand-text-on-card relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-start/5 to-brand-accent-end/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="absolute top-0 right-0 w-[60rem] h-[60rem] bg-brand-accent-start/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[200px]" />
            <div className="absolute bottom-0 left-0 w-[60rem] h-[60rem] bg-brand-accent-end/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-[200px]" />
            
            <div className="relative z-10">
              <h2 className="text-5xl md:text-[8rem] mb-12 tracking-tighter font-black text-brand-text-on-card leading-[0.85]">Ready for an <br /><span className="text-brand-accent-start italic">Elite</span> Journey?</h2>
              <p className="text-2xl md:text-4xl text-brand-text-on-card/60 mb-20 max-w-3xl mx-auto font-medium leading-relaxed">
                Join thousands of professionals and businesses who trust Otto for their statutory needs.
              </p>
              <button className="btn-premium group flex items-center gap-6 text-xl px-16 py-8 mx-auto">
                Get Compliance Support
                <ArrowRight size={32} className="transition-transform group-hover:translate-x-4" />
              </button>
              <p className="mt-16 text-[10px] font-black tracking-[0.5em] text-white/20 uppercase">
                Serving 5000+ satisfied clients across 10 countries.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black/40 text-brand-text-muted/40 py-24 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 items-center gap-16 font-medium">
          <div className="flex flex-col gap-4 items-center md:items-start">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-brand-accent-start/20 rounded-2xl flex items-center justify-center border border-brand-accent-start/20">
                <ShieldCheck className="text-brand-accent-end w-7 h-7" />
              </div>
              <span className="text-2xl font-display font-black text-white tracking-tighter uppercase">
                OTTO <span className="text-brand-accent-end">Compliance</span>
              </span>
            </div>
            <p className="text-xs tracking-widest uppercase text-white/20 font-black">Professional Statutory Partner</p>
          </div>
          
          <div className="flex justify-center gap-16 text-[10px] font-black tracking-[0.3em] uppercase">
            <a href="#" className="hover:text-white transition-all">Privacy</a>
            <a href="#" className="hover:text-white transition-all">Terms</a>
            <a href="#" className="hover:text-white transition-all">Social</a>
          </div>
          
          <div className="text-sm text-center md:text-right font-bold">
            © 2026 OTTO COMPLIANCE. <br />
            <span className="text-[10px] opacity-40 uppercase tracking-widest">Built for Excellence</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
