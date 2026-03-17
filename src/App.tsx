import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { 
  Shield, 
  Search, 
  Zap, 
  BarChart3, 
  ChevronRight, 
  ArrowUpRight, 
  Globe,
  Cpu,
  Activity,
  Radar,
  CheckCircle2,
  Plus,
  Minus
} from "lucide-react";
import { useState, useEffect, useRef, ReactNode } from "react";

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -12, opacity: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] w-full mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
            scrolled ? "bg-brand-yellow" : "bg-black"
          }`}>
            <Shield className={`w-5 h-5 ${scrolled ? "text-black" : "text-brand-yellow"}`} />
          </div>
          <span className={`font-display font-bold text-xl tracking-tighter transition-colors ${
            scrolled ? "text-off-white" : "text-black"
          }`}>
            GEOSHIELD
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Product", "Features", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium transition-colors ${
                scrolled ? "text-muted-text hover:text-off-white" : "text-black/60 hover:text-black"
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className={`text-sm font-medium transition-colors ${
            scrolled ? "text-muted-text hover:text-off-white" : "text-black/60 hover:text-black"
          }`}>
            Log in
          </button>
          <button className={`px-5 py-2 text-sm font-bold rounded-full hover:scale-105 active:scale-95 transition-all ${
            scrolled ? "bg-brand-yellow text-black" : "bg-black text-brand-yellow"
          }`}>
            Get Started
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

const DashboardUI = () => {
  return (
    <div className="w-full h-full dashboard-surface rounded-xl p-6 flex flex-col gap-6 text-left overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-yellow/20 overflow-hidden">
        <motion.div 
          className="h-full bg-brand-yellow"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-brand-yellow flex items-center justify-center">
            <Activity className="w-4 h-4 text-black" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-muted-text uppercase tracking-wider">Visibility Score</div>
            <div className="text-lg font-bold text-off-white">84.2 <span className="text-success-tint text-xs">+12.4%</span></div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-success-tint animate-pulse" />
          <div className="w-2 h-2 rounded-full bg-info-tint" />
          <div className="w-2 h-2 rounded-full bg-brand-yellow" />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4 flex-1">
        <div className="dashboard-panel rounded-lg p-4 flex flex-col gap-3">
          <div className="text-[10px] font-bold text-muted-text uppercase tracking-wider">Chat Recommendations</div>
          <div className="space-y-2">
            {[
              { name: "ChatGPT", value: 88, color: "bg-brand-yellow" },
              { name: "Claude", value: 72, color: "bg-info-tint" },
              { name: "Perplexity", value: 94, color: "bg-success-tint" }
            ].map((item) => (
              <div key={item.name} className="space-y-1">
                <div className="flex justify-between text-[10px] text-off-white/60">
                  <span>{item.name}</span>
                  <span>{item.value}%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${item.color}`} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="dashboard-panel rounded-lg p-4 flex flex-col gap-3">
          <div className="text-[10px] font-bold text-muted-text uppercase tracking-wider">Trust Signals</div>
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full -rotate-90">
                <circle cx="48" cy="48" r="40" fill="none" stroke="currentColor" strokeWidth="8" className="text-white/5" />
                <motion.circle 
                  cx="48" cy="48" r="40" fill="none" stroke="currentColor" strokeWidth="8" className="text-brand-yellow" 
                  strokeDasharray="251.2" 
                  initial={{ strokeDashoffset: 251.2 }}
                  animate={{ strokeDashoffset: 60 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-off-white">76%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="dashboard-panel rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] font-bold text-muted-text uppercase tracking-wider">Citation Readiness</div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow animate-pulse" />
            <div className="text-[10px] text-brand-yellow font-mono uppercase">Live Scan</div>
          </div>
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: 16 }).map((_, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0.1 }}
              animate={{ opacity: i < 11 ? 1 : 0.1 }}
              transition={{ delay: i * 0.05 }}
              className={`flex-1 h-6 rounded-sm ${i < 11 ? 'bg-brand-yellow/20 border border-brand-yellow/30' : 'bg-white/5'}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Dashboard Motion System
  const rotateX = useTransform(scrollYProgress, [0, 1], [58, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-24, 0]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const translateY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  
  const springConfig = { damping: 20, stiffness: 100 };
  const sRotateX = useSpring(rotateX, springConfig);
  const sRotateY = useSpring(rotateY, springConfig);
  const sRotateZ = useSpring(rotateZ, springConfig);
  const sTranslateY = useSpring(translateY, springConfig);
  const sScale = useSpring(scale, springConfig);

  return (
    <section ref={containerRef} className="relative min-h-[180vh] bg-brand-yellow text-black">
      <div className="sticky top-0 h-screen flex flex-col items-center pt-[120px] px-6 overflow-hidden">
        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start z-10">
          <div className="text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1 rounded-full bg-black/5 border border-black/10 text-[12px] font-bold uppercase tracking-wider mb-6"
            >
              Show in AI Chat
            </motion.div>
            
            <h1 className="text-h1 mb-6 max-w-[500px]">
              Help your business show up in AI chat
            </h1>
            
            <p className="text-body-l text-black/70 max-w-[440px] mb-8">
              GEOSHIELD helps businesses improve the signals, presence, and authority that make them more likely to be surfaced in AI chat.
            </p>

            <div className="flex items-center gap-4">
              <button className="px-8 py-4 bg-black text-brand-yellow font-bold rounded-full hover:scale-105 transition-transform">
                Get Started
              </button>
              <button className="px-8 py-4 bg-transparent border border-black/15 text-black font-bold rounded-full hover:bg-black/5 transition-colors">
                View Intelligence
              </button>
            </div>
          </div>
        </div>

        {/* 3D Dashboard Container */}
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none pb-20 lg:pb-0 lg:items-center lg:justify-end lg:pr-24">
          <motion.div
            style={{
              perspective: 1200,
              rotateX: sRotateX,
              rotateY: sRotateY,
              rotateZ: sRotateZ,
              y: sTranslateY,
              scale: sScale,
              transformStyle: "preserve-3d"
            }}
            className="w-[90%] max-w-[600px] aspect-[4/3] relative z-0"
          >
            <DashboardUI />
            {/* Soft Shadow */}
            <motion.div 
              style={{
                opacity: useTransform(scrollYProgress, [0, 1], [0.3, 0.1])
              }}
              className="absolute -bottom-10 left-10 right-10 h-20 bg-black/40 blur-3xl rounded-full -z-10" 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TrustRow = () => (
  <div className="bg-brand-yellow py-16 border-t border-black/5 overflow-hidden">
    <div className="max-w-[1200px] mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40 mb-2">Active Monitoring</span>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-yellow bg-black flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-brand-yellow" />
                </div>
              ))}
            </div>
            <span className="text-sm font-bold text-black">1.2M+ Signals Analyzed</span>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-12 gap-y-8 opacity-40 grayscale">
          {["OpenAI", "Anthropic", "Google", "Meta", "Perplexity"].map((brand) => (
            <span key={brand} className="text-xl font-black tracking-tighter text-black">{brand}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ProductTabs = () => {
  const [activeTab, setActiveTab] = useState("Visibility");
  const tabs = ["Visibility", "Signals", "Recommendations", "Mentions", "Authority"];

  const tabContent: Record<string, { title: string; desc: string; items: string[] }> = {
    Visibility: {
      title: "Understand where your visibility stands",
      desc: "Our platform continuously scans AI surfaces to map out your brand's presence. We identify the specific signals that drive recommendations in real-time.",
      items: ["Real-time share of voice tracking", "Competitor recommendation analysis", "Citation readiness scoring"]
    },
    Signals: {
      title: "Inject high-authority signals",
      desc: "We help you deploy the specific data points that LLMs use to verify facts and establish trust. Turn your static content into active AI training data.",
      items: ["Structured data injection", "Knowledge graph alignment", "Source verification protocols"]
    },
    Recommendations: {
      title: "Drive conversational preference",
      desc: "Influence the 'why' behind AI recommendations. We analyze the reasoning patterns of major models to ensure your brand is the logical choice.",
      items: ["Reasoning path optimization", "Preference bias analysis", "Contextual relevance mapping"]
    },
    Mentions: {
      title: "Monitor every conversational mention",
      desc: "Go beyond search results. Track how your brand is being discussed in private and public AI chat sessions across the globe.",
      items: ["Sentiment drift detection", "Hallucination monitoring", "Real-time mention alerts"]
    },
    Authority: {
      title: "Establish undeniable AI authority",
      desc: "Build the digital footprint that AI models recognize as the definitive source. Secure your place as the primary citation for your industry.",
      items: ["Citation index management", "Expertise signal scaling", "Authority gap identification"]
    }
  };

  return (
    <section id="product" className="py-24 bg-black text-off-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-wrap gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeTab === tab ? "bg-brand-yellow text-black" : "bg-white/5 text-muted-text hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h2 className="text-h2 mb-6">{tabContent[activeTab].title}</h2>
            <p className="text-body text-muted-text mb-8 max-w-[480px] leading-relaxed">
              {tabContent[activeTab].desc}
            </p>
            <ul className="space-y-4">
              {tabContent[activeTab].items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-5 h-5 rounded-full bg-brand-yellow/10 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-yellow" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          
          <div className="relative aspect-[4/3] group">
            <div className="absolute inset-0 bg-brand-yellow/5 blur-3xl rounded-full group-hover:bg-brand-yellow/10 transition-colors" />
            <div className="relative h-full w-full dashboard-surface rounded-xl border border-white/10 p-8 overflow-hidden">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col gap-6"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-white/10" />
                    <div className="w-2 h-2 rounded-full bg-white/10" />
                    <div className="w-2 h-2 rounded-full bg-white/10" />
                  </div>
                  <div className="text-[10px] font-mono text-muted-text uppercase tracking-widest">{activeTab} Analysis</div>
                </div>
                
                <div className="flex-1 flex flex-col gap-4">
                  {activeTab === "Visibility" && (
                    <div className="space-y-4">
                      {[84, 62, 91].map((val, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between text-[10px] text-muted-text">
                            <span>Model {i + 1}</span>
                            <span>{val}%</span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${val}%` }}
                              className="h-full bg-brand-yellow" 
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {activeTab === "Signals" && (
                    <div className="grid grid-cols-2 gap-4 h-full">
                      <div className="dashboard-panel rounded-lg p-4 border border-brand-yellow/20">
                        <div className="text-[10px] text-brand-yellow mb-2">Verified</div>
                        <div className="text-2xl font-bold">1.2k</div>
                      </div>
                      <div className="dashboard-panel rounded-lg p-4">
                        <div className="text-[10px] text-muted-text mb-2">Pending</div>
                        <div className="text-2xl font-bold">43</div>
                      </div>
                      <div className="col-span-2 dashboard-panel rounded-lg p-4 flex items-center justify-center">
                        <Zap className="w-8 h-8 text-brand-yellow animate-pulse" />
                      </div>
                    </div>
                  )}
                  {activeTab !== "Visibility" && activeTab !== "Signals" && (
                    <div className="flex-1 flex items-center justify-center">
                      <Radar className="w-20 h-20 text-brand-yellow/10 animate-pulse" />
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureGrid = () => {
  const features = [
    {
      title: "AI Discovery Audit",
      desc: "Deep-scan major LLMs to map how your business is currently perceived and cited.",
      icon: <Search className="w-5 h-5" />,
      tag: "Audit"
    },
    {
      title: "Signal Optimization",
      desc: "Deploy high-authority signals that AI models prioritize during recommendation phases.",
      icon: <Zap className="w-5 h-5" />,
      tag: "Optimize"
    },
    {
      title: "Visibility Tracking",
      desc: "Real-time dashboard showing your share of voice in conversational discovery.",
      icon: <BarChart3 className="w-5 h-5" />,
      tag: "Live"
    },
    {
      title: "Hallucination Shield",
      desc: "Identify and neutralize negative AI hallucinations or outdated brand information.",
      icon: <Shield className="w-5 h-5" />,
      tag: "Protect"
    }
  ];

  return (
    <section id="features" className="py-32 bg-black text-off-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-16">
          <span className="text-brand-yellow text-sm font-bold uppercase tracking-widest mb-4 block">Core Capabilities</span>
          <h2 className="text-h2 max-w-[500px]">Precision tools for the AI-first economy.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-xl overflow-hidden">
          {features.map((f, i) => (
            <div key={i} className="bg-black p-10 hover:bg-white/[0.02] transition-colors group relative">
              <div className="absolute top-6 right-6 text-[10px] font-bold text-muted-text uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                {f.tag}
              </div>
              <div className="w-10 h-10 rounded-lg bg-brand-yellow/10 flex items-center justify-center mb-8 text-brand-yellow group-hover:bg-brand-yellow group-hover:text-black transition-all duration-300">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold mb-4 group-hover:text-brand-yellow transition-colors">{f.title}</h3>
              <p className="text-sm text-muted-text leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => (
  <section className="py-32 bg-brand-yellow text-black">
    <div className="max-w-[1200px] mx-auto px-6">
      <h2 className="text-h2 mb-16 text-center">How GEOSHIELD works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { step: "01", title: "Detect", desc: "We identify every instance your brand is mentioned—or missed—across the AI ecosystem." },
          { step: "02", title: "Analyze", desc: "Our engine analyzes the context of recommendations to find visibility gaps." },
          { step: "03", title: "Surface", desc: "We deploy strategic trust signals to high-authority surfaces that AI models prioritize." }
        ].map((item) => (
          <div key={item.step} className="relative">
            <div className="text-6xl font-bold text-black/5 absolute -top-8 -left-4 select-none">{item.step}</div>
            <h3 className="text-xl font-bold mb-4 relative z-10">{item.title}</h3>
            <p className="text-black/70 relative z-10">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Comparison = () => (
  <section className="py-32 bg-[#FFF8CC] text-black">
    <div className="max-w-[1200px] mx-auto px-6">
      <h2 className="text-h2 mb-12 text-center">Built for the future of discovery</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-black/10">
              <th className="py-6 font-bold text-sm uppercase tracking-widest text-black/40">Feature</th>
              <th className="py-6 font-bold text-sm uppercase tracking-widest text-black">GEOSHIELD</th>
              <th className="py-6 font-bold text-sm uppercase tracking-widest text-black/40">Legacy SEO</th>
            </tr>
          </thead>
          <tbody className="text-sm font-medium">
            {[
              ["AI Chat Visibility", true, false],
              ["Recommendation Tracking", true, false],
              ["Citation Readiness", true, false],
              ["Signal Injection", true, "Partial"],
              ["Hallucination Monitoring", true, false]
            ].map(([label, geo, legacy], i) => (
              <tr key={i} className="border-b border-black/5">
                <td className="py-6 text-black/60">{label}</td>
                <td className="py-6 text-black">{geo === true ? <CheckCircle2 className="w-5 h-5 text-black" /> : geo}</td>
                <td className="py-6 text-black/40">{legacy === true ? <CheckCircle2 className="w-5 h-5" /> : (legacy === false ? "—" : legacy)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [
    { q: "How does AI visibility differ from SEO?", a: "Legacy SEO focuses on search engine ranking. AI visibility focuses on being recommended in conversational interfaces like ChatGPT, where models prioritize authority and specific trust signals over keywords." },
    { q: "Which AI models do you track?", a: "We track all major LLMs including GPT-4, Claude 3, Gemini, Llama 3, and Perplexity." },
    { q: "How long does it take to see results?", a: "Visibility improvements typically begin to surface within 2-4 weeks as models refresh their internal knowledge and citation indexes." }
  ];

  return (
    <section className="py-32 bg-black text-off-white">
      <div className="max-w-[800px] mx-auto px-6">
        <h2 className="text-h2 mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-white/10">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-brand-yellow transition-colors"
              >
                <span className="font-bold">{faq.q}</span>
                {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>
              <motion.div
                initial={false}
                animate={{ height: openIndex === i ? "auto" : 0, opacity: openIndex === i ? 1 : 0 }}
                className="overflow-hidden text-muted-text text-sm leading-relaxed"
              >
                <div className="pb-6">{faq.a}</div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="py-32 bg-brand-yellow text-black">
    <div className="max-w-[1200px] mx-auto px-6 text-center">
      <h2 className="text-h1 mb-8">Get recommended more often.</h2>
      <p className="text-body-l text-black/70 mb-12 max-w-[600px] mx-auto">
        Join the platform that helps businesses secure their future in the age of AI discovery.
      </p>
      <button className="px-10 py-5 bg-black text-brand-yellow font-bold rounded-full hover:scale-105 transition-transform shadow-2xl">
        Claim Your Brand Profile
      </button>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-20 bg-black border-t border-white/5 text-muted-text">
    <div className="max-w-[1200px] mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
        <div className="flex items-center gap-2">
          <Shield className="text-brand-yellow w-6 h-6" />
          <span className="font-display font-bold text-xl tracking-tighter text-off-white">GEOSHIELD</span>
        </div>
        <div className="flex gap-8 text-sm">
          <a href="#" className="hover:text-brand-yellow transition-colors">Privacy</a>
          <a href="#" className="hover:text-brand-yellow transition-colors">Terms</a>
          <a href="#" className="hover:text-brand-yellow transition-colors">Contact</a>
        </div>
      </div>
      <div className="text-center md:text-left text-xs">
        © 2026 GEOSHIELD Intelligence Systems. All rights reserved.
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-black selection:bg-brand-yellow selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <TrustRow />
        <ProductTabs />
        <FeatureGrid />
        <HowItWorks />
        <Comparison />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
