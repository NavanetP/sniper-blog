import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Share2,
  Tag,
  User,
  Shield,
  Network,
  Wifi,
  Cloud,
  Lock,
  Eye,
  Activity,
  Settings,
  Cpu,
  Globe,
  HeartHandshake,
  Layers,
  BarChart2,
} from "lucide-react";
import { AnimatePresence, motion, useInView, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.16, 1, 0.3, 1] as const;

// ─────────────────────────────────────────────────────────
// READING PROGRESS
// ─────────────────────────────────────────────────────────
const ReadingProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#1d1d1f] z-[9999] origin-left"
    />
  );
};

// ─────────────────────────────────────────────────────────
// WHITE CURTAIN
// ─────────────────────────────────────────────────────────
const WhiteScreenTransition = ({ onComplete }: { onComplete: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.to(ref.current, { yPercent: -105, duration: 0.9, ease: "power3.inOut", delay: 0.2, onComplete });
  }, []);
  return <div ref={ref} className="fixed inset-0 bg-white z-[9998] will-change-transform" />;
};

// ─────────────────────────────────────────────────────────
// FADE UP
// ─────────────────────────────────────────────────────────
const FadeUp = ({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease, delay }}>
      {children}
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────
// PROSE
// ─────────────────────────────────────────────────────────
const Prose = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`text-[17px] leading-[1.78] text-[#3d3d3f] ${className}`}>{children}</div>
);

// ─────────────────────────────────────────────────────────
// CALLOUT
// ─────────────────────────────────────────────────────────
const Callout = ({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "tip" | "warning" }) => {
  const styles = {
    info:    "bg-[#f5f5f7] border-l-4 border-[#1d1d1f] text-[#1d1d1f]",
    tip:     "bg-[#f0fdf4] border-l-4 border-[#16a34a] text-[#15803d]",
    warning: "bg-[#fffbeb] border-l-4 border-[#d97706] text-[#92400e]",
  };
  return (
    <div className={`rounded-r-xl px-6 py-5 my-8 ${styles[type]}`}>
      <div className="text-[15px] leading-relaxed font-medium">{children}</div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// SECTION HEADING
// ─────────────────────────────────────────────────────────
const SectionHeading = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <FadeUp>
    <h2 id={id} className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold text-[#1d1d1f] leading-tight mt-16 mb-6 scroll-mt-24">
      {children}
    </h2>
  </FadeUp>
);

// ─────────────────────────────────────────────────────────
// NUMBERED STEP — large Prismic numeral
// ─────────────────────────────────────────────────────────
const NumberedStep = ({ number, title, children, inView }: {
  number: number; title: string; children: React.ReactNode; inView: boolean;
}) => (
  <motion.div
    className="flex gap-6 sm:gap-8 py-8 border-b border-[#e5e5ea] last:border-b-0"
    initial={{ opacity: 0, x: -20 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.6, ease, delay: 0.05 + (number - 1) * 0.06 }}
  >
    <div className="flex-shrink-0 w-14 sm:w-16">
      <span className="text-[56px] sm:text-[72px] font-black leading-none text-[#e5e5ea] select-none" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
    </div>
    <div className="flex-1 pt-2">
      <h3 className="text-[18px] sm:text-[20px] font-bold text-[#1d1d1f] mb-3 leading-snug">{title}</h3>
      <div className="text-[15px] sm:text-[16px] leading-relaxed text-[#3d3d3f] space-y-3">{children}</div>
    </div>
  </motion.div>
);

// ─────────────────────────────────────────────────────────
// CHECK ITEM
// ─────────────────────────────────────────────────────────
const CheckItem = ({ children, inView, delay = 0 }: { children: React.ReactNode; inView: boolean; delay?: number }) => (
  <motion.li
    className="flex items-start gap-3 text-[15px] sm:text-[16px] text-[#3d3d3f]"
    initial={{ opacity: 0, x: -12 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.45, ease, delay }}
  >
    <CheckCircle2 className="w-[18px] h-[18px] text-[#1d1d1f] mt-0.5 flex-shrink-0" />
    <span>{children}</span>
  </motion.li>
);

// ─────────────────────────────────────────────────────────
// PILLAR CARD
// ─────────────────────────────────────────────────────────
const PillarCard = ({ icon: Icon, title, description, index, inView }: {
  icon: React.ElementType; title: string; description: string; index: number; inView: boolean;
}) => (
  <motion.div
    className="flex gap-4 p-5 sm:p-6 rounded-xl border border-[#e5e5ea] bg-white hover:shadow-md transition-shadow duration-300"
    initial={{ opacity: 0, y: 24 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.55, ease, delay: 0.05 + index * 0.07 }}
  >
    <div className="w-10 h-10 rounded-xl bg-[#1d1d1f] flex items-center justify-center flex-shrink-0">
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      <h4 className="text-[15px] font-bold text-[#1d1d1f] mb-1 leading-snug">{title}</h4>
      <p className="text-[14px] text-[#6e6e73] leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// ─────────────────────────────────────────────────────────
// FAQ ACCORDION
// ─────────────────────────────────────────────────────────
const FaqItem = ({ q, a, index }: { q: string; a: string; index: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className="border-b border-[#e5e5ea] last:border-b-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease, delay: index * 0.05 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        aria-expanded={open}
      >
        <span className="text-[16px] sm:text-[17px] font-semibold text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors leading-snug">{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25, ease }}>
          <ChevronDown className="w-5 h-5 text-[#8e8e93] flex-shrink-0" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[15px] sm:text-[16px] text-[#6e6e73] leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────
// RELATED CARD
// ─────────────────────────────────────────────────────────
const RelatedCard = ({ post }: {
  post: { title: string; category: string; image: string; readTime: string; href: string };
}) => (
  <a href={post.href} className="group block bg-white rounded-xl overflow-hidden border border-[#e5e5ea] hover:shadow-lg transition-shadow duration-300">
    <div className="relative h-44 sm:h-48 overflow-hidden">
      <img src={post.image} alt={post.title} loading="lazy" decoding="async"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute top-3 left-3">
        <span className="bg-black/70 text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm">
          {post.category}
        </span>
      </div>
    </div>
    <div className="p-5">
      <h3 className="text-[15px] font-semibold text-[#1d1d1f] mb-2 leading-snug group-hover:text-[#0066cc] transition-colors line-clamp-2">{post.title}</h3>
      <span className="text-xs text-[#8e8e93] flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5" /> {post.readTime}
      </span>
    </div>
  </a>
);

// ─────────────────────────────────────────────────────────
// STICKY SIDEBAR TOC
// ─────────────────────────────────────────────────────────
const TOC_LINKS = [
  { id: "why-changing",    label: "Why Network Security Is Changing" },
  { id: "eight-pillars",   label: "8 Key Considerations" },
  { id: "challenges",      label: "Common Challenges" },
  { id: "modernise",       label: "How to Modernise" },
  { id: "sniper-cisco",    label: "How Sniper Can Help" },
  { id: "faq",             label: "FAQ" },
];

const SidebarTOC = () => {
  const [activeId, setActiveId] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const article = document.getElementById("blog-article-body-ai");
    if (!article) return;
    const onScroll = () => {
      const rect = article.getBoundingClientRect();
      setVisible(rect.top < 140 && rect.bottom > 200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    TOC_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { rootMargin: "-15% 0px -70% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div
        className={`hidden xl:block fixed top-28 z-40 transition-all duration-300 ${
          visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 pointer-events-none"
        }`}
        style={{ left: "max(1.5rem, calc(50% - 40rem - 1rem))", width: "13rem" }}
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl border border-[#e5e5ea] shadow-sm p-4 space-y-0.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8e8e93] mb-3 px-2">On this page</p>
          {TOC_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`w-full text-left text-[13px] px-2 py-2 rounded-lg transition-all duration-200 leading-snug flex items-center gap-2 group ${
                activeId === id ? "text-[#1d1d1f] font-semibold" : "text-[#8e8e93] hover:text-[#1d1d1f]"
              }`}
            >
              <span className={`flex-shrink-0 h-4 rounded-full transition-all duration-200 ${
                activeId === id ? "w-[3px] bg-[#1d1d1f]" : "w-[2px] bg-[#e5e5ea] group-hover:bg-[#c7c7cc]"
              }`} />
              {label}
            </button>
          ))}
          <div className="pt-3 mt-1 border-t border-[#e5e5ea]">
            <button
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
              className="flex items-center gap-2 text-[13px] text-[#8e8e93] hover:text-[#1d1d1f] px-2 py-2 rounded-lg hover:bg-[#f5f5f7] transition-all w-full"
            >
              <Share2 className="w-3.5 h-3.5 flex-shrink-0" /> Copy link
            </button>
          </div>
        </div>
      </div>
      <aside className="hidden xl:block w-52 flex-shrink-0" aria-hidden="true" />
    </>
  );
};

// ═══════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════
const BlogAI = () => {
  const [showWhiteScreen, setShowWhiteScreen] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const tags: [string, string][] = [
      ["geo.region", "IN"], ["geo.placename", "India"],
      ["geo.position", "20.5937;78.9629"], ["ICBM", "20.5937, 78.9629"],
    ];
    const added: HTMLMetaElement[] = [];
    tags.forEach(([name, content]) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) { el = document.createElement("meta"); el.name = name; document.head.appendChild(el); added.push(el); }
      el.content = content;
    });
    return () => added.forEach(el => el.remove());
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Enterprise Network Security in the AI Era: Why Zero Trust, SASE & Secure Networking Matter",
      description: "How businesses can combine networking, cybersecurity, Zero Trust and intelligent network management to protect modern enterprise environments.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80",
      author: { "@type": "Organization", name: "Sniper Systems & Solutions" },
      publisher: {
        "@type": "Organization",
        name: "Sniper Systems & Solutions",
        logo: { "@type": "ImageObject", url: "https://sniperindia.com/wp-content/uploads/2023/09/logo.png" },
      },
      datePublished: "2026-11-05",
      dateModified: "2026-11-05",
      mainEntityOfPage: { "@type": "WebPage", "@id": "https://sniperindia.com/blog/enterprise-network-security-zero-trust-sase-cisco" },
      keywords: "Enterprise Network Security, Zero Trust Security, SASE Solutions, SD-WAN Solutions, Cisco Networking India, Secure Networking India, Network Security Solutions India",
    });
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  useSEO({
    title: "Enterprise Network Security: Zero Trust, SASE & Cisco Networking Solutions",
    description: "Discover how Zero Trust, SASE, SD-WAN and Cisco networking solutions help businesses strengthen enterprise network security and protect modern IT environments.",
    keywords: "Enterprise Network Security, Secure Networking, Cisco Networking Solutions India, Zero Trust Security, SASE Solutions, SD-WAN Solutions India, Network Security Solutions India, Enterprise Cybersecurity, Cisco Secure Access, Network Infrastructure India",
    ogTitle: "Enterprise Network Security in the AI Era: Why Zero Trust, SASE & Secure Networking Matter",
    ogDescription: "Zero Trust, SASE, SD-WAN, Cisco networking — how businesses can build a secure, resilient enterprise network in the age of AI and hybrid work.",
    ogImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80",
    ogUrl: "https://sniperindia.com/blog/enterprise-network-security-zero-trust-sase-cisco",
    canonicalUrl: "https://sniperindia.com/blog/enterprise-network-security-zero-trust-sase-cisco",
    twitterTitle: "Enterprise Network Security: Zero Trust, SASE & Cisco Networking Solutions",
    twitterDescription: "Zero Trust, SASE, SD-WAN, AI network security and Cisco — how to build an integrated enterprise network security architecture.",
    twitterImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80",
  });

  useEffect(() => {
    const fn = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const heroHeadingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = heroHeadingRef.current;
    if (!el) return;
    const words = el.querySelectorAll(".hw");
    const t = gsap.fromTo(words,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.055, delay: 1.1 }
    );
    return () => { t.kill(); };
  }, []);

  const stepsRef    = useRef(null);
  const pillarsRef  = useRef(null);
  const modernRef   = useRef(null);

  const stepsInView   = useInView(stepsRef,   { once: true, margin: "-60px" });
  const pillarsInView = useInView(pillarsRef, { once: true, margin: "-60px" });
  const modernInView  = useInView(modernRef,  { once: true, margin: "-60px" });

  // ── DATA ──────────────────────────────────────────────
  const secureNetworkComponents = [
    "Enterprise routers and switches",
    "Next-generation firewalls",
    "Network segmentation",
    "Identity and access management",
    "Secure remote connectivity",
    "Software-Defined Wide Area Networking (SD-WAN)",
    "Zero Trust Network Access (ZTNA)",
    "Continuous monitoring and threat detection",
  ];

  const ztComponents = [
    { label: "Identity Verification",   desc: "Confirm the identity of users and devices before granting access." },
    { label: "Least-Privilege Access",  desc: "Give users and systems only the permissions required for their responsibilities." },
    { label: "Network Segmentation",    desc: "Separate applications, workloads and environments to limit unnecessary communication." },
    { label: "Continuous Monitoring",   desc: "Monitor network activity and investigate unusual behaviour or potential threats." },
    { label: "Secure Remote Access",    desc: "Protect users connecting from offices, homes, branches and other locations." },
  ];

  const saseComponents = [
    { icon: Network,  label: "SD-WAN",           desc: "Manages and optimises network traffic across branch offices, cloud platforms, data centres and internet connections." },
    { icon: Shield,   label: "SWG",              desc: "Inspects web traffic and helps block malicious websites, unsafe downloads and suspicious activity." },
    { icon: Cloud,    label: "CASB",             desc: "Provides visibility and security controls for cloud applications and SaaS usage." },
    { icon: Lock,     label: "FWaaS",            desc: "Delivers cloud-based firewall protection and network security policies." },
    { icon: Eye,      label: "ZTNA",             desc: "Provides application-specific access based on identity, device posture and contextual verification." },
  ];

  const aiChallenges = [
    "Greater visibility — identify users, devices, applications and AI agents across the network",
    "Identity-based protection — clear access policies for both employees and automated systems",
    "Faster threat detection — network telemetry, analytics and monitoring for unusual activity",
    "Controlled automation — apply automation with appropriate governance and human oversight",
    "Data protection — prevent unauthorised access as workloads and AI applications become more connected",
  ];

  const sdwanBenefits = [
    "Manage connectivity across branch locations",
    "Prioritise important business applications",
    "Improve traffic routing and application performance",
    "Support cloud and SaaS access",
    "Apply network segmentation and security policies",
    "Monitor network performance and connectivity",
  ];

  const commonChallenges = [
    { icon: Globe,    title: "Multiple Branch Locations",    desc: "Maintaining consistent security policies across offices, branches and remote locations." },
    { icon: Eye,      title: "Limited Network Visibility",   desc: "Disconnected monitoring tools make it harder to identify unusual traffic and investigate incidents." },
    { icon: Cloud,    title: "Increasing Cloud Adoption",    desc: "Businesses need secure connectivity to public cloud, private cloud and SaaS applications." },
    { icon: Cpu,      title: "Remote Workforce Security",    desc: "Employees from different locations require consistent identity verification and access controls." },
    { icon: Settings, title: "Legacy Network Infrastructure",desc: "Older devices and architectures may lack capabilities for modern security and performance requirements." },
    { icon: Layers,   title: "Multiple Security Platforms",  desc: "Managing different security products independently increases complexity and inconsistent enforcement." },
  ];

  const moderniseSteps = [
    { step: "Assess the Existing Environment", detail: "Review network devices, applications, users, locations, existing security tools and infrastructure dependencies." },
    { step: "Identify Security Gaps",          detail: "Evaluate access permissions, outdated devices, network segmentation, firewall policies and visibility limitations." },
    { step: "Design the Architecture",         detail: "Determine the role of enterprise networking, Zero Trust, SD-WAN, SASE and other required security controls." },
    { step: "Select the Right Technologies",   detail: "Evaluate solutions based on business requirements, existing infrastructure, scalability and budget." },
    { step: "Deploy in Stages",                detail: "Implement the architecture according to business priorities and operational dependencies." },
    { step: "Monitor and Optimise",            detail: "Continuously review performance, connectivity, security events and infrastructure health." },
  ];

  const sniperCapabilities = [
    { icon: Network,      title: "Network Architecture & Consulting",    description: "Solution design for enterprise networking, Zero Trust, SASE and secure connectivity aligned to business requirements." },
    { icon: Shield,       title: "Enterprise Cybersecurity",             description: "Cisco security solutions, Zero Trust frameworks, threat protection and secure access controls." },
    { icon: Wifi,         title: "Enterprise & Campus Networking",        description: "Cisco Catalyst, Cisco Meraki, enterprise routers, switches and wireless infrastructure." },
    { icon: Globe,        title: "SD-WAN & WAN Connectivity",            description: "Cisco SD-WAN deployment for distributed branches, cloud access and application-aware routing." },
    { icon: Cloud,        title: "SASE & Secure Access",                 description: "Cisco Unified SASE, Secure Web Gateway, CASB, ZTNA and cloud-delivered security services." },
    { icon: Activity,     title: "Data Centre Networking",               description: "High-speed switching, routing and network fabric for virtualised and AI-enabled data centre environments." },
    { icon: BarChart2,    title: "Managed Network Services",             description: "Proactive monitoring, maintenance, incident management and performance reporting for enterprise networks." },
    { icon: HeartHandshake,title: "Cisco Webex Collaboration",           description: "Communication, video conferencing and team collaboration capabilities for enterprise environments." },
  ];

  const faqs = [
    { q: "What is secure networking?",                               a: "Secure networking integrates network connectivity, security controls, identity management and monitoring to protect users, devices, applications and infrastructure across enterprise environments." },
    { q: "Why is network security important for businesses?",        a: "Network security helps protect business systems and information against unauthorised access, malicious traffic, data exposure and network-based threats. It also supports reliable connectivity and business continuity." },
    { q: "What is the difference between Zero Trust and SASE?",     a: "Zero Trust is a security approach based on continuous verification and least-privilege access. SASE is an architecture that combines networking and cloud-delivered security services to apply consistent access policies across distributed users and locations." },
    { q: "How does SD-WAN improve enterprise networking?",           a: "SD-WAN provides software-based control over WAN connectivity and traffic routing. It can help organisations manage branch connections, improve application routing, prioritise critical traffic and integrate network security across distributed locations." },
    { q: "What is the difference between SASE and SSE?",            a: "SASE combines SD-WAN networking capabilities with cloud-delivered security services. SSE focuses specifically on the security side of this architecture, including SWG, CASB, FWaaS and ZTNA capabilities." },
    { q: "How is AI changing enterprise network security?",          a: "AI introduces new traffic patterns, automated identities and additional attack opportunities. Businesses need improved visibility, identity controls, threat detection and governed automation to address these changing requirements." },
    { q: "What Cisco networking solutions does Sniper offer?",       a: "Sniper's published Cisco portfolio includes enterprise routers, switches, wireless controllers, networking infrastructure, cybersecurity solutions, Cisco Webex collaboration, Cisco Catalyst, Cisco Meraki and SD-WAN technologies." },
    { q: "Can Sniper help businesses modernise their network?",      a: "Yes. Sniper's published networking services include network architecture and consulting, enterprise and campus networking, data centre networking, wireless, SD-WAN, network security and managed network services." },
  ];

  const relatedPosts = [
    { title: "AI Is Changing Enterprise Networking: Is Your Business Network Ready for What's Next?",         category: "Enterprise Networking", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",    readTime: "13 min read", href: "/blog/ai-ready-enterprise-networking" },
    { title: "AWS Zero Trust Architecture: Secure EC2 Workloads Without Public IPs or SSH",                   category: "Cloud Security",        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",  readTime: "12 min read", href: "/blog/aws-zero-trust-architecture-ec2-ssm" },
    { title: "AI-Powered Phishing Attacks: Why Businesses Need Passkeys and Phishing-Resistant MFA",          category: "Cybersecurity",         image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",    readTime: "14 min read", href: "/blog/ai-phishing-passkeys-yubikey-enterprise-mfa" },
  ];

  return (
    <Layout>
      {showWhiteScreen && <WhiteScreenTransition onComplete={() => setShowWhiteScreen(false)} />}
      <ReadingProgressBar />

      {/* ═══ HERO ════════════════════════════════════════════════════════ */}
      <section className="bg-[#fbfbfd] pt-28 sm:pt-32 pb-0 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto">

          <FadeUp>
            <div className="flex items-center gap-2 text-[13px] text-[#8e8e93] mb-8">
              <a href="/blog" className="hover:text-[#1d1d1f] transition-colors">Blog</a>
              <span>/</span>
              <span className="text-[#1d1d1f]">Enterprise Networking</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.05}>
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0066cc] bg-[#e8f0fe] px-3 py-1.5 rounded-full mb-6">
              <Shield className="w-3.5 h-3.5" />
              Zero Trust · SASE · Cisco · Secure Networking
            </span>
          </FadeUp>

          <h1
            ref={heroHeadingRef}
            className="text-[36px] sm:text-[52px] md:text-[60px] lg:text-[66px] font-black text-[#1d1d1f] leading-[1.04] tracking-tight mb-6"
            aria-label="Enterprise Network Security in the AI Era: Why Zero Trust, SASE & Secure Networking Matter"
          >
            {["Enterprise", "Network"].map((w, i) => (
              <span key={i} className="hw inline-block opacity-0 mr-[0.15em]">{w}</span>
            ))}
            <br />
            {["Security", "in", "the"].map((w, i) => (
              <span key={i + 2} className="hw inline-block opacity-0 mr-[0.15em]">{w}</span>
            ))}
            <br className="hidden sm:block" />
            {["AI", "Era"].map((w, i) => (
              <span key={i + 5} className="hw inline-block opacity-0 mr-[0.15em]">{w}</span>
            ))}
          </h1>

          <FadeUp delay={0.15}>
            <p className="text-[18px] sm:text-[21px] text-[#6e6e73] leading-relaxed max-w-3xl mb-10 font-normal">
              Why Zero Trust, SASE and secure networking matter — how businesses can combine
              networking, cybersecurity and intelligent management to protect modern enterprise
              environments.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pb-8 border-b border-[#e5e5ea] text-[13px] sm:text-[14px]">
              <span className="flex items-center gap-2 text-[#3d3d3f]">
                <div className="w-8 h-8 rounded-full bg-[#1d1d1f] flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                Sniper Systems
              </span>
              <span className="flex items-center gap-1.5 text-[#8e8e93]">
                <Calendar className="w-4 h-4" /> November 5, 2026
              </span>
              <span className="flex items-center gap-1.5 text-[#8e8e93]">
                <Clock className="w-4 h-4" /> 15 min read
              </span>
              <span className="flex items-center gap-1.5 text-[#0066cc] bg-[#e8f0fe] px-2.5 py-1 rounded-full font-medium">
                <Tag className="w-3.5 h-3.5" /> Enterprise Networking
              </span>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.25} className="max-w-5xl mx-auto pt-8">
          <div className="relative rounded-t-3xl overflow-hidden h-[240px] sm:h-[400px] md:h-[500px] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80"
              alt="Enterprise network security — Zero Trust, SASE and Cisco secure networking"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          </div>
        </FadeUp>
      </section>

      {/* ═══ BODY ════════════════════════════════════════════════════════ */}
      <div className="bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex gap-12 xl:gap-16 items-start">

            <SidebarTOC />

            <article id="blog-article-body-ai" className="flex-1 min-w-0">

              <FadeUp>
                <Callout type="tip">
                  <strong>TL;DR:</strong> Enterprise networks are becoming increasingly
                  complex as businesses adopt cloud, hybrid work, connected devices and AI.
                  Secure networking brings connectivity and security together within an
                  integrated architecture — combining Zero Trust, network segmentation, SASE,
                  SD-WAN and continuous monitoring to build more secure, reliable and resilient
                  enterprise networks. For organisations in India, integrating networking and
                  cybersecurity is becoming an important consideration when modernising IT
                  infrastructure.
                </Callout>
              </FadeUp>

              {/* ══ WHY CHANGING ══════════════════════════════════════════ */}
              <SectionHeading id="why-changing">Why Is Enterprise Network Security Changing?</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Enterprise networking was traditionally designed around connecting office
                    users, servers, applications and branch locations — with security implemented
                    through separate firewalls and appliances. Modern business environments
                    operate differently. Employees access applications from multiple locations.
                    Workloads run across public cloud, private cloud and data centres. IoT devices,
                    mobile endpoints and AI-powered applications introduce additional connections
                    that need to be managed and secured.
                  </p>
                  <p className="mt-4">
                    Cisco's secure networking strategy emphasises identity-aware security,
                    continuous verification, network visibility and protection across users,
                    devices, workloads and AI agents.
                  </p>
                </Prose>
              </FadeUp>

              <FadeUp delay={0.05} className="mt-4">
                <Callout type="info">
                  <strong>Network security should not be an additional layer added after
                  network deployment.</strong> It should be considered from the beginning of
                  network architecture and design.
                </Callout>
              </FadeUp>

              {/* ══ 8 PILLARS ══════════════════════════════════════════════ */}
              <SectionHeading id="eight-pillars">8 Key Considerations for Enterprise Network Security</SectionHeading>

              <div ref={stepsRef} className="divide-y divide-[#e5e5ea] border-t border-[#e5e5ea] my-8">

                <NumberedStep number={1} title="What Is Secure Networking?" inView={stepsInView}>
                  <p>
                    Secure networking integrates network connectivity, security controls,
                    access management and monitoring into a coordinated architecture. Instead
                    of managing networking and cybersecurity as disconnected environments,
                    businesses establish consistent security policies across users, devices,
                    applications and infrastructure.
                  </p>
                  <p>A secure enterprise network may combine:</p>
                  <ul className="mt-3 space-y-2.5 list-none">
                    {secureNetworkComponents.map((item, i) => (
                      <CheckItem key={i} inView={stepsInView} delay={0.03 + i * 0.04}>{item}</CheckItem>
                    ))}
                  </ul>
                </NumberedStep>

                <NumberedStep number={2} title="Why Zero Trust Is Important for Modern Enterprise Networks" inView={stepsInView}>
                  <p>
                    Zero Trust Security follows a simple principle: never trust users, devices
                    or applications by default. Access should be verified using identity, device
                    security posture, contextual signals and permissions. For businesses, Zero
                    Trust network security involves:
                  </p>
                  <div className="grid grid-cols-1 gap-3 mt-4">
                    {ztComponents.map((item, i) => (
                      <motion.div key={i}
                        className="flex items-start gap-3 p-4 rounded-xl border border-[#e5e5ea] bg-[#f9f9fb]"
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, ease, delay: 0.04 + i * 0.06 }}>
                        <Lock className="w-4 h-4 text-[#1d1d1f] mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-[14px] font-bold text-[#1d1d1f]">{item.label} — </span>
                          <span className="text-[14px] text-[#6e6e73]">{item.desc}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <Callout type="warning">
                    As organisations introduce AI agents, access management becomes more
                    complex. These agents may interact with business applications, data and
                    tools, creating additional identities that need appropriate governance.
                    A secure network architecture must account for <strong>both human and
                    non-human identities</strong>.
                  </Callout>
                </NumberedStep>

                <NumberedStep number={3} title="How SASE Combines Networking and Security" inView={stepsInView}>
                  <p>
                    Secure Access Service Edge (SASE) is a cloud-delivered architecture that
                    combines networking capabilities with security services to provide consistent
                    access controls across distributed users, devices, branches and applications.
                    According to Cisco's SASE architecture overview, its core components include:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    {saseComponents.map((item, i) => (
                      <motion.div key={i}
                        className="flex gap-3 p-4 rounded-xl border border-[#e5e5ea] bg-[#f9f9fb]"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, ease, delay: 0.04 + i * 0.07 }}>
                        <div className="w-8 h-8 rounded-lg bg-[#1d1d1f] flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-[13px] font-bold text-[#1d1d1f] mb-0.5">{item.label}</p>
                          <p className="text-[12px] text-[#6e6e73] leading-snug">{item.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </NumberedStep>

                <NumberedStep number={4} title="How AI Is Changing Network Security Requirements" inView={stepsInView}>
                  <p>
                    AI-powered applications and autonomous agents can generate traffic,
                    communicate with services and interact with business information at a pace
                    that traditional network designs were not necessarily built to manage. At the
                    same time, attackers can use AI to accelerate reconnaissance and support
                    sophisticated attacks. This creates several challenges:
                  </p>
                  <ul className="mt-3 space-y-2.5 list-none">
                    {aiChallenges.map((item, i) => (
                      <CheckItem key={i} inView={stepsInView} delay={0.03 + i * 0.05}>{item}</CheckItem>
                    ))}
                  </ul>
                  <Callout type="info">
                    For businesses preparing to scale AI adoption, network security should be
                    included in the infrastructure readiness plan rather than treated as a
                    later-stage consideration.
                  </Callout>
                </NumberedStep>

                <NumberedStep number={5} title="SD-WAN and Secure Connectivity for Distributed Businesses" inView={stepsInView}>
                  <p>
                    Software-Defined Wide Area Networking (SD-WAN) provides a software-controlled
                    approach to managing network traffic across multiple connectivity paths — MPLS,
                    broadband, dedicated internet and 4G/5G. It can help organisations:
                  </p>
                  <ul className="mt-3 space-y-2.5 list-none">
                    {sdwanBenefits.map((item, i) => (
                      <CheckItem key={i} inView={stepsInView} delay={0.03 + i * 0.04}>{item}</CheckItem>
                    ))}
                  </ul>
                  <p>
                    When combined with appropriate security capabilities, SD-WAN can form an
                    important part of a broader secure networking or SASE architecture.{" "}
                    <a href="/solutions/networking-solutions" className="text-[#0066cc] underline underline-offset-2 hover:no-underline">
                      Explore Sniper's Networking Solutions
                    </a>{" "}
                    for enterprise networking, SD-WAN, wireless, network security and managed
                    services.
                  </p>
                </NumberedStep>

                <NumberedStep number={6} title="Why Unified Network Management Matters" inView={stepsInView}>
                  <p>
                    Managing switches, routers, wireless infrastructure, firewalls and security
                    systems through disconnected management tools increases IT team workload and
                    makes troubleshooting more difficult. Unified network management aims to bring
                    infrastructure visibility, configuration, monitoring and security operations
                    into a more coordinated environment.
                  </p>
                  <p>
                    Cisco Cloud Control provides a unified management experience across supported
                    networking and security infrastructure. Cisco is also advancing Agentic
                    Operations (AgenticOps), where AI-assisted capabilities can help identify
                    operational issues and support troubleshooting through governed automation.
                  </p>
                  <Callout type="warning">
                    Automation should operate within defined permissions and approval processes,
                    particularly when changes can affect business-critical connectivity.
                  </Callout>
                </NumberedStep>

              </div>

              {/* ══ CHALLENGES ════════════════════════════════════════════ */}
              <SectionHeading id="challenges">Common Enterprise Network Security Challenges</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>Many organisations face similar challenges when managing their networking and cybersecurity infrastructure:</p>
                </Prose>
              </FadeUp>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                {commonChallenges.map((item, i) => (
                  <motion.div key={i}
                    className="flex gap-4 p-5 rounded-xl border border-[#e5e5ea] bg-[#f9f9fb]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease, delay: 0.04 + i * 0.07 }}>
                    <div className="w-9 h-9 rounded-xl bg-[#1d1d1f] flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-[14px] font-bold text-[#1d1d1f] mb-0.5">{item.title}</p>
                      <p className="text-[13px] text-[#6e6e73] leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* ══ HOW TO MODERNISE ══════════════════════════════════════ */}
              <SectionHeading id="modernise">How Businesses Can Build a Secure Enterprise Network</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Modernising an enterprise network requires more than purchasing new switches
                    or installing additional security appliances. IT leaders should start with
                    a structured assessment:
                  </p>
                </Prose>
              </FadeUp>

              <div ref={modernRef} className="relative pl-8 border-l-2 border-[#e5e5ea] mt-8 mb-12 space-y-0">
                {moderniseSteps.map(({ step, detail }, i) => (
                  <motion.div key={i} className="relative pb-7 last:pb-0"
                    initial={{ opacity: 0, x: -14 }}
                    animate={modernInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.45, ease, delay: i * 0.07 }}>
                    <div className="absolute -left-[calc(2rem+5px)] top-1 w-3 h-3 rounded-full bg-[#1d1d1f] border-2 border-white ring-1 ring-[#1d1d1f]" />
                    <p className="text-[15px] sm:text-[16px] leading-snug">
                      <strong className="font-semibold text-[#1d1d1f]">{step}</strong>
                      <span className="text-[#6e6e73] ml-2 text-[14px]">— {detail}</span>
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* ══ SNIPER ════════════════════════════════════════════════ */}
              <SectionHeading id="sniper-cisco">How Sniper Supports Cisco Networking and Security Solutions</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Sniper Systems &amp; Solutions is a{" "}
                    <strong>Cisco Authorized Partner in India</strong>, offering Cisco enterprise
                    networking, collaboration and cybersecurity solutions. Its published Cisco
                    portfolio includes networking infrastructure, enterprise cybersecurity, Cisco
                    Webex collaboration, Cisco Catalyst, Cisco Meraki, SD-WAN and related
                    networking technologies. Sniper supports organisations through solution
                    planning, technology selection, tailored deployment, integration and
                    ongoing support.
                  </p>
                </Prose>
              </FadeUp>

              <div ref={pillarsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                {sniperCapabilities.map((item, i) => (
                  <PillarCard key={i} {...item} index={i} inView={pillarsInView} />
                ))}
              </div>

              <FadeUp delay={0.05} className="my-8">
                <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
                  {[
                    { label: "Cisco Networking & Security",   href: "/partners/cisco" },
                    { label: "Enterprise Networking Solutions",href: "/solutions/networking-solutions" },
                    { label: "Cloud Solutions",               href: "/solutions/cloud-solutions" },
                  ].map((link, i) => (
                    <motion.a key={i} href={link.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-[#1d1d1f] border border-[#e5e5ea] rounded-full hover:bg-[#1d1d1f] hover:text-white hover:border-[#1d1d1f] transition-all duration-200"
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, ease, delay: 0.05 + i * 0.08 }}>
                      {link.label} <ArrowRight className="w-3.5 h-3.5" />
                    </motion.a>
                  ))}
                </div>
              </FadeUp>

              {/* ══ FAQ ═══════════════════════════════════════════════════ */}
              <SectionHeading id="faq">Frequently Asked Questions</SectionHeading>

              <FadeUp className="border-t border-[#e5e5ea] divide-y divide-transparent my-4">
                {faqs.map((f, i) => (
                  <FaqItem key={i} {...f} index={i} />
                ))}
              </FadeUp>

              {/* ══ CTA ═══════════════════════════════════════════════════ */}
              <FadeUp delay={0.1} className="mt-16">
                <div className="rounded-2xl bg-[#1d1d1f] text-white px-8 sm:px-12 py-10 sm:py-14 text-center">
                  <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#8e8e93] mb-4">
                    Build a more secure network
                  </p>
                  <h2 className="text-[28px] sm:text-[36px] font-black leading-tight mb-4">
                    Planning to Modernise Your Enterprise Network?
                  </h2>
                  <p className="text-[16px] text-[#aeaeb2] max-w-xl mx-auto mb-8 leading-relaxed">
                    Talk to Sniper about Cisco Networking and Security Solutions — Zero Trust,
                    SASE, SD-WAN and secure networking for your enterprise environment.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-[#1d1d1f] font-semibold rounded-full hover:bg-[#f5f5f7] transition-colors text-[15px]"
                    >
                      Get in touch <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="/solutions/networking-solutions"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-[#3d3d3f] text-white font-semibold rounded-full hover:border-white transition-colors text-[15px]"
                    >
                      Explore Networking Solutions
                    </a>
                  </div>
                </div>
              </FadeUp>

            </article>
          </div>
        </div>
      </div>

      {/* ═══ RELATED POSTS ═══════════════════════════════════════════════ */}
      <section className="bg-[#f5f5f7] py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp className="mb-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#8e8e93] mb-2">Keep reading</p>
                <h2 className="text-[28px] sm:text-[34px] font-black text-[#1d1d1f] leading-tight">More from the blog</h2>
              </div>
              <a href="/blog" className="hidden sm:inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0066cc] hover:underline">
                View all <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {relatedPosts.map((post, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <RelatedCard post={post} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-11 h-11 bg-[#1d1d1f] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
            aria-label="Scroll to top"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
          >
            <ArrowRight className="w-5 h-5 -rotate-90" />
          </motion.button>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default BlogAI;
