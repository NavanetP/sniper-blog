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
  Lock,
  Key,
  Fingerprint,
  AlertTriangle,
  Users,
  Cloud,
  Monitor,
  Settings,
  GraduationCap,
  HeartHandshake,
  Cpu,
  Eye,
  Zap,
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
    transition={{ duration: 0.6, ease, delay: 0.05 + (number - 1) * 0.07 }}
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
// THREAT CARD
// ─────────────────────────────────────────────────────────
const ThreatCard = ({ icon: Icon, title, description, index, inView }: {
  icon: React.ElementType; title: string; description: string; index: number; inView: boolean;
}) => (
  <motion.div
    className="flex gap-4 p-5 rounded-xl border border-[#fee2e2] bg-[#fff8f8]"
    initial={{ opacity: 0, y: 20 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.5, ease, delay: 0.04 + index * 0.07 }}
  >
    <div className="w-9 h-9 rounded-xl bg-[#dc2626] flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-white" />
    </div>
    <div>
      <p className="text-[14px] font-bold text-[#1d1d1f] mb-0.5">{title}</p>
      <p className="text-[13px] text-[#6e6e73] leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// ─────────────────────────────────────────────────────────
// USE CASE CARD
// ─────────────────────────────────────────────────────────
const UseCaseCard = ({ icon: Icon, title, description, index, inView }: {
  icon: React.ElementType; title: string; description: string; index: number; inView: boolean;
}) => (
  <motion.div
    className="flex gap-4 p-5 sm:p-6 rounded-xl border border-[#e5e5ea] bg-white hover:shadow-md transition-shadow duration-300"
    initial={{ opacity: 0, y: 24 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.55, ease, delay: 0.05 + index * 0.08 }}
  >
    <div className="w-10 h-10 rounded-xl bg-[#f5f5f7] flex items-center justify-center flex-shrink-0">
      <Icon className="w-5 h-5 text-[#1d1d1f]" />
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
  { id: "ai-phishing-risk",   label: "Why AI Phishing Is a Serious Risk" },
  { id: "passwords-not-enough", label: "Why Passwords Aren't Enough" },
  { id: "phishing-resistant", label: "What Is Phishing-Resistant MFA?" },
  { id: "passkeys",           label: "How Passkeys Protect Businesses" },
  { id: "hardware-vs-otp",    label: "Hardware Keys vs OTP MFA" },
  { id: "yubikey",            label: "How YubiKey Strengthens Identity" },
  { id: "ten-times-trust",    label: "Ten Times Trust" },
  { id: "implementation",     label: "Implementation Steps" },
  { id: "sniper",             label: "How Sniper Can Help" },
  { id: "faq",                label: "FAQ" },
];

const SidebarTOC = () => {
  const [activeId, setActiveId] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const article = document.getElementById("blog-article-body-ah");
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
              className={`w-full text-left text-[12px] px-2 py-1.5 rounded-lg transition-all duration-200 leading-snug flex items-center gap-2 group ${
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
const BlogAH = () => {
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
      headline: "AI-Powered Phishing Attacks: Why Businesses Need Passkeys and Phishing-Resistant MFA",
      description: "How AI-driven cyber threats are changing enterprise identity security and why organisations are moving towards hardware-backed authentication with YubiKey.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80",
      author: { "@type": "Organization", name: "Sniper Systems & Solutions" },
      publisher: {
        "@type": "Organization",
        name: "Sniper Systems & Solutions",
        logo: { "@type": "ImageObject", url: "https://sniperindia.com/wp-content/uploads/2023/09/logo.png" },
      },
      datePublished: "2026-11-05",
      dateModified: "2026-11-05",
      mainEntityOfPage: { "@type": "WebPage", "@id": "https://sniperindia.com/blog/ai-phishing-passkeys-yubikey-enterprise-mfa" },
      keywords: "AI phishing attacks, passkeys enterprise, phishing-resistant MFA, YubiKey India, FIDO2 authentication, hardware security key India, enterprise identity security, Yubico India, passwordless authentication India",
    });
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  useSEO({
    title: "AI-Powered Phishing Attacks: Why Businesses Need Passkeys and Phishing-Resistant MFA | Sniper",
    description: "How AI-driven cyber threats are changing enterprise identity security and why organisations are moving to FIDO2 passkeys and hardware-backed authentication with YubiKey — a guide for businesses in India.",
    keywords: "AI phishing attacks India, passkeys enterprise security, phishing-resistant MFA India, YubiKey India, FIDO2 authentication India, hardware security key India, enterprise identity security, Yubico authorized partner India, passwordless authentication India, phishing prevention enterprise",
    ogTitle: "AI-Powered Phishing Attacks: Why Businesses Need Passkeys and Phishing-Resistant MFA",
    ogDescription: "AI phishing, deepfakes, credential harvesting — why passwords and OTP MFA are no longer enough and how FIDO2 passkeys and YubiKey protect enterprise identities.",
    ogImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80",
    ogUrl: "https://sniperindia.com/blog/ai-phishing-passkeys-yubikey-enterprise-mfa",
    canonicalUrl: "https://sniperindia.com/blog/ai-phishing-passkeys-yubikey-enterprise-mfa",
    twitterTitle: "AI-Powered Phishing Attacks: Why Businesses Need Passkeys and Phishing-Resistant MFA",
    twitterDescription: "FIDO2 passkeys, hardware security keys, YubiKey — why AI phishing makes traditional passwords and OTP MFA insufficient for enterprise security.",
    twitterImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80",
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

  const threatsRef   = useRef(null);
  const passkeysRef  = useRef(null);
  const useCasesRef  = useRef(null);
  const stepsRef     = useRef(null);
  const servicesRef  = useRef(null);

  const threatsInView  = useInView(threatsRef,  { once: true, margin: "-60px" });
  const passkeysInView = useInView(passkeysRef, { once: true, margin: "-60px" });
  const useCasesInView = useInView(useCasesRef, { once: true, margin: "-60px" });
  const stepsInView    = useInView(stepsRef,    { once: true, margin: "-60px" });
  const servicesInView = useInView(servicesRef, { once: true, margin: "-60px" });

  // ── DATA ──────────────────────────────────────────────
  const aiThreats = [
    { icon: AlertTriangle, title: "AI-Generated Phishing Emails",    description: "Professionally written messages that imitate customers, executives, vendors and business partners — bypassing traditional spelling/formatting detection." },
    { icon: Monitor,       title: "Fake Login Websites",             description: "Realistic replicas of login portals that capture passwords and OTPs in real time before redirecting users." },
    { icon: Users,         title: "Executive Impersonation",         description: "Fraudulent communications imitating senior management to request payments, credentials or confidential information." },
    { icon: Eye,           title: "Deepfake Voice & Video",          description: "Synthetic media used to impersonate trusted individuals during calls and virtual meetings." },
    { icon: Lock,          title: "Credential Harvesting",           description: "Fake authentication pages that capture passwords, OTPs and other login information for immediate reuse." },
  ];

  const passkeysItems = [
    "Reduced dependence on traditional passwords",
    "Protection against common credential phishing techniques",
    "Stronger identity verification",
    "Improved authentication experience",
    "Support for passwordless login",
    "Better alignment with Zero Trust security strategies",
  ];

  const yubiKeyUseCases = [
    { icon: Users,    title: "Workforce Authentication",           description: "Phishing-resistant MFA and passwordless authentication for employees across supported business applications and cloud platforms." },
    { icon: Lock,     title: "Privileged Access Management",       description: "Hardware-backed verification for IT administrators and privileged users with access to critical systems, infrastructure and confidential data." },
    { icon: Cpu,      title: "Remote & Hybrid Workforce Security", description: "Consistent authentication for employees working through VPNs, cloud applications and remote access platforms beyond traditional office networks." },
    { icon: Cloud,    title: "Cloud Application Security",         description: "FIDO2-based authentication for Microsoft 365, Google Workspace and other enterprise cloud services." },
    { icon: Settings, title: "Developer & IT Infrastructure",      description: "Strong authentication for source-code repositories, cloud consoles, privileged credentials and sensitive deployment environments." },
  ];

  const tenTimesTrustItems = [
    "Strong identity verification",
    "Phishing-resistant authentication",
    "Secure software development",
    "Protection of business credentials",
    "Better access governance",
    "Continuous security improvements",
  ];

  const implementationSteps = [
    { title: "Assess Existing Authentication",    detail: "Review password policies, existing MFA systems, privileged accounts, cloud applications and remote access requirements." },
    { title: "Identify High-Risk Users",           detail: "Prioritise IT administrators, executives, finance teams, developers and employees with access to sensitive business information." },
    { title: "Evaluate Application Compatibility", detail: "Identify applications and services that support FIDO2, WebAuthn, smart card authentication or other relevant YubiKey protocols." },
    { title: "Plan Hardware Key Deployment",       detail: "Determine appropriate YubiKey models, authentication requirements, user quantities and backup-key policies." },
    { title: "Configure Identity & Access",        detail: "Integrate with compatible identity providers, enterprise applications and access management systems." },
    { title: "Establish Recovery & Lifecycle",     detail: "Define secure enrolment, replacement, recovery, revocation and device management procedures." },
    { title: "Monitor and Improve",                detail: "Review authentication activity, user adoption and access policies regularly to maintain programme effectiveness." },
  ];

  const sniperServices = [
    { icon: Key,          title: "YubiKey Solution Consulting",      description: "Evaluate suitable authentication solutions based on the organisation's security requirements and existing identity environment." },
    { icon: Settings,     title: "Enterprise Deployment",            description: "Support the deployment of hardware security keys across enterprise users, applications and environments." },
    { icon: Lock,         title: "IAM Integration",                  description: "Support integration with compatible identity providers, enterprise applications and access management systems." },
    { icon: Users,        title: "Workforce & Remote Access",        description: "Strengthen authentication across cloud applications, remote access environments and business systems." },
    { icon: GraduationCap,title: "Training & Technical Support",     description: "User onboarding, implementation planning and ongoing technical support for Yubico deployments." },
    { icon: HeartHandshake,title: "Passwordless & Privileged Access",description: "Help organisations replace password-based authentication and strengthen privileged account security with FIDO2." },
  ];

  const faqs = [
    { q: "What is the best way to prevent AI-powered phishing attacks?",       a: "Businesses should combine employee awareness, email security, identity governance, endpoint protection and phishing-resistant authentication. FIDO2 passkeys and hardware security keys help prevent stolen credentials from being reused on fraudulent websites." },
    { q: "What is the difference between passkeys and passwords?",             a: "Passwords are manually entered secrets that can be stolen, guessed or reused. Passkeys use public-key cryptography, allowing authentication without sharing a password. Their origin-bound design makes them resistant to common credential phishing attacks." },
    { q: "Are passkeys more secure than traditional MFA?",                     a: "FIDO-based passkeys provide stronger phishing resistance than conventional OTP-based authentication. However, security also depends on the authenticator type, account recovery process, enrolment controls and enterprise configuration." },
    { q: "What is a YubiKey used for?",                                        a: "A YubiKey is a hardware security key used for authentication. Depending on the model and application, it supports FIDO2, WebAuthn, smart card authentication, OTP and other protocols. Businesses use YubiKeys to strengthen workforce authentication, privileged access and passwordless login." },
    { q: "How does YubiKey prevent phishing?",                                 a: "YubiKey supports FIDO-based authentication, which uses cryptographic verification tied to the legitimate website or application. A fraudulent website cannot collect and reuse the authentication response in the way it can with a password or OTP." },
    { q: "Can YubiKey be used with Microsoft 365 and Google Workspace?",       a: "Yes. YubiKey supports compatible FIDO2 authentication workflows for Microsoft and Google services. Exact capabilities depend on the service configuration, account policies, device and authentication requirements." },
    { q: "Is YubiKey suitable for enterprise organisations?",                  a: "Yes. YubiKey solutions can support enterprise authentication requirements including workforce security, privileged access, remote work, cloud application protection and passwordless authentication." },
    { q: "Where can businesses get Yubico solutions in India?",                a: "Businesses can explore Yubico hardware security keys and enterprise authentication solutions through Sniper Systems & Solutions, a Yubico Authorized Partner in India." },
  ];

  const relatedPosts = [
    { title: "Microsoft Security Copilot: The Future of AI-Powered Enterprise Cybersecurity in 2026",           category: "Cybersecurity",    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",    readTime: "10 min read", href: "/blog/microsoft-security-copilot-ai-powered-enterprise-cybersecurity-2026" },
    { title: "Microsoft 365 Copilot for Business: Security, Data Governance & Adoption Checklist",              category: "Microsoft",        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",  readTime: "13 min read", href: "/blog/microsoft-365-copilot-security-governance-adoption" },
    { title: "AWS Zero Trust Architecture: Secure EC2 Workloads Without Public IPs or SSH",                     category: "Cloud Security",   image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",  readTime: "12 min read", href: "/blog/aws-zero-trust-architecture-ec2-ssm" },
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
              <span className="text-[#1d1d1f]">Cybersecurity</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.05}>
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0066cc] bg-[#e8f0fe] px-3 py-1.5 rounded-full mb-6">
              <Shield className="w-3.5 h-3.5" />
              Phishing-Resistant MFA · YubiKey · FIDO2
            </span>
          </FadeUp>

          <h1
            ref={heroHeadingRef}
            className="text-[36px] sm:text-[52px] md:text-[60px] lg:text-[68px] font-black text-[#1d1d1f] leading-[1.04] tracking-tight mb-6"
            aria-label="AI-Powered Phishing Attacks: Why Businesses Need Passkeys and Phishing-Resistant MFA"
          >
            {["AI-Powered", "Phishing"].map((w, i) => (
              <span key={i} className="hw inline-block opacity-0 mr-[0.15em]">{w}</span>
            ))}
            <br />
            {["Attacks"].map((w, i) => (
              <span key={i + 2} className="hw inline-block opacity-0 mr-[0.15em]">{w}</span>
            ))}
          </h1>

          <FadeUp delay={0.15}>
            <p className="text-[18px] sm:text-[21px] text-[#6e6e73] leading-relaxed max-w-3xl mb-10 font-normal">
              Why businesses need passkeys and phishing-resistant MFA — how AI-driven cyber
              threats are changing enterprise identity security and why organisations are
              moving to hardware-backed authentication with YubiKey.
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
                <Clock className="w-4 h-4" /> 14 min read
              </span>
              <span className="flex items-center gap-1.5 text-[#0066cc] bg-[#e8f0fe] px-2.5 py-1 rounded-full font-medium">
                <Tag className="w-3.5 h-3.5" /> Cybersecurity
              </span>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.25} className="max-w-5xl mx-auto pt-8">
          <div className="relative rounded-t-3xl overflow-hidden h-[240px] sm:h-[400px] md:h-[500px] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80"
              alt="AI-powered phishing attacks — enterprise passkeys and phishing-resistant MFA with YubiKey"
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

            <article id="blog-article-body-ah" className="flex-1 min-w-0">

              <FadeUp>
                <Callout type="tip">
                  <strong>TL;DR:</strong> AI-powered phishing attacks are making it
                  increasingly difficult for businesses to distinguish legitimate communications
                  from fraudulent ones. Traditional passwords, OTPs and employee awareness may
                  not provide sufficient protection against increasingly sophisticated attacks.
                  Phishing-resistant MFA, FIDO2 authentication and hardware-backed passkeys
                  offer a stronger approach — and with YubiKey from Yubico, organisations can
                  strengthen workforce security, protect privileged accounts and support
                  passwordless access across cloud, hybrid and on-premises environments.
                </Callout>
              </FadeUp>

              {/* ══ SECTION 1 ─────────────────────────────────────────── */}
              <SectionHeading id="ai-phishing-risk">Why Are AI-Powered Phishing Attacks Becoming a Serious Business Risk?</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Phishing has traditionally relied on fraudulent emails, suspicious links
                    and impersonation to trick individuals into revealing credentials.
                    Generative AI is changing how these attacks are created and delivered.
                    Cybercriminals can use AI tools to produce convincing emails, replicate
                    business communication styles, create realistic websites and personalise
                    messages for specific employees or organisations.
                  </p>
                  <p className="mt-4">
                    This makes traditional phishing detection methods less reliable.
                    Identifying spelling mistakes, unusual formatting or generic messages is
                    no longer enough. Common AI-assisted phishing techniques include:
                  </p>
                </Prose>
              </FadeUp>

              <div ref={threatsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                {aiThreats.map((item, i) => (
                  <ThreatCard key={i} {...item} index={i} inView={threatsInView} />
                ))}
              </div>

              {/* ══ SECTION 2 ─────────────────────────────────────────── */}
              <SectionHeading id="passwords-not-enough">Why Traditional Passwords and MFA Are No Longer Enough</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Passwords remain one of the most common authentication methods across
                    enterprise applications. However, weak passwords, reused credentials,
                    credential theft and social engineering can expose business accounts.
                    Traditional MFA adds another verification step — but not all MFA methods
                    offer the same level of phishing resistance.
                  </p>
                  <p className="mt-4">
                    Attackers can create fake login pages that capture passwords and OTPs in
                    real time. They may also manipulate users into approving fraudulent
                    authentication requests.
                  </p>
                </Prose>
              </FadeUp>

              <FadeUp delay={0.05} className="mt-4">
                <Callout type="warning">
                  According to the 2026 Global State of Authentication research from Yubico
                  and Okta, many technology and security professionals continue to rely on
                  passwords despite recognising the advantages of modern authentication methods.
                  <br /><br />
                  <strong>Cybersecurity should not depend entirely on employees identifying
                  every phishing attempt.</strong> Organisations need authentication systems
                  designed to prevent stolen credentials from being reused by attackers.
                </Callout>
              </FadeUp>

              {/* ══ SECTION 3 ─────────────────────────────────────────── */}
              <SectionHeading id="phishing-resistant">What Is Phishing-Resistant MFA?</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Phishing-resistant MFA uses authentication methods designed to prevent
                    attackers from capturing and reusing login credentials through fraudulent
                    websites. Unlike conventional authentication that may rely on passwords
                    or manually entered codes, phishing-resistant authentication uses
                    cryptographic verification tied to the legitimate website or service.
                  </p>
                </Prose>
              </FadeUp>

              <FadeUp delay={0.05} className="my-8">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {["FIDO2 authentication", "WebAuthn", "Hardware security keys", "Device-bound passkeys", "Public-key cryptography", "Origin-bound credentials"].map((item, i) => (
                    <motion.div key={i}
                      className="p-4 rounded-xl border border-[#e5e5ea] bg-[#f9f9fb] text-center"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, ease, delay: 0.04 + i * 0.06 }}>
                      <Fingerprint className="w-5 h-5 text-[#1d1d1f] mx-auto mb-2" />
                      <p className="text-[13px] font-semibold text-[#1d1d1f]">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </FadeUp>

              {/* ══ SECTION 4 ─────────────────────────────────────────── */}
              <SectionHeading id="passkeys">How Do Passkeys Protect Businesses from Phishing Attacks?</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Passkeys are digital credentials that use public-key cryptography to
                    authenticate users without requiring traditional passwords. A passkey
                    consists of a cryptographic key pair:
                  </p>
                </Prose>
              </FadeUp>

              <FadeUp delay={0.05} className="my-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: "Public key",  bg: "bg-[#f5f5f7]", desc: "Stored with the website or application providing authentication — shared openly." },
                    { title: "Private key", bg: "bg-[#f0fdf4]", desc: "Stored securely on the user's device or supported authenticator — never shared." },
                  ].map((item, i) => (
                    <div key={i} className={`${item.bg} rounded-2xl border border-[#e5e5ea] p-5 sm:p-6`}>
                      <div className="flex items-center gap-2 mb-3">
                        <Key className="w-5 h-5 text-[#1d1d1f]" />
                        <p className="text-[14px] font-bold text-[#1d1d1f]">{item.title}</p>
                      </div>
                      <p className="text-[13px] text-[#6e6e73] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </FadeUp>

              <FadeUp>
                <Prose>
                  <p>
                    Passkeys are associated with the legitimate website or application for
                    which they were created. This <strong>origin binding</strong> helps prevent
                    credentials from being used on fraudulent websites. For enterprises,
                    passkeys can provide:
                  </p>
                </Prose>
              </FadeUp>

              <div ref={passkeysRef} className="my-8 bg-[#f9f9fb] rounded-2xl border border-[#e5e5ea] p-6 sm:p-8">
                <ul className="space-y-3">
                  {passkeysItems.map((item, i) => (
                    <CheckItem key={i} inView={passkeysInView} delay={0.03 + i * 0.05}>{item}</CheckItem>
                  ))}
                </ul>
              </div>

              <FadeUp>
                <Callout type="warning">
                  Businesses should also secure account recovery, device enrolment and
                  administrative access. These processes must maintain the same security
                  standards as the primary authentication method.
                </Callout>
              </FadeUp>

              {/* ══ SECTION 5 — Comparison Table ══════════════════════════ */}
              <SectionHeading id="hardware-vs-otp">Hardware Security Keys vs Traditional MFA: What Is the Difference?</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Hardware security keys provide an additional level of authentication
                    assurance by storing cryptographic credentials in a dedicated physical
                    device. A YubiKey is an example of a hardware security key designed to
                    support phishing-resistant authentication through FIDO2 and WebAuthn.
                  </p>
                </Prose>
              </FadeUp>

              <FadeUp delay={0.05} className="my-8">
                <div className="overflow-hidden rounded-2xl border border-[#e5e5ea]">
                  <table className="w-full text-[14px]">
                    <thead>
                      <tr className="bg-[#1d1d1f] text-white">
                        <th className="text-left px-5 py-3.5 font-semibold w-[36%]">Capability</th>
                        <th className="text-left px-5 py-3.5 font-semibold border-l border-gray-700 w-[32%]">Traditional OTP MFA</th>
                        <th className="text-left px-5 py-3.5 font-semibold border-l border-gray-700 bg-[#16a34a]/20 w-[32%]">Hardware-backed auth</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Password dependency",       "Usually required",           "Can support passwordless"],
                        ["Phishing resistance",       "Vulnerable to real-time OTP","FIDO auth is origin-bound"],
                        ["Physical authenticator",    "Not required",               "Dedicated hardware key"],
                        ["Public-key cryptography",   "Not inherent to OTP",        "Supported through FIDO2"],
                        ["Enterprise identity",       "Additional verification",    "Strong phishing-resistant auth"],
                        ["Cross-device use",          "Depends on method",          "Supported across compatible platforms"],
                      ].map(([cap, otp, hw], i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#f9f9fb]"}>
                          <td className="px-5 py-3 text-[#1d1d1f] font-medium border-t border-[#e5e5ea] text-[13px]">{cap}</td>
                          <td className="px-5 py-3 text-[#6e6e73] border-t border-[#e5e5ea] border-l border-l-[#e5e5ea] text-[13px]">{otp}</td>
                          <td className="px-5 py-3 text-[#16a34a] font-medium border-t border-[#e5e5ea] border-l border-l-[#e5e5ea] text-[13px]">{hw}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </FadeUp>

              {/* ══ SECTION 6 — YubiKey Use Cases ════════════════════════ */}
              <SectionHeading id="yubikey">How YubiKey Helps Strengthen Enterprise Identity Security</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    YubiKey, developed by Yubico, is a hardware security key designed to
                    provide strong authentication across supported applications, operating
                    systems and enterprise environments. It supports authentication standards
                    including FIDO2 and WebAuthn depending on the device model. Unlike
                    authentication methods that depend on SMS messages or mobile codes,
                    FIDO-based authentication uses cryptographic verification to help protect
                    users against phishing.
                  </p>
                </Prose>
              </FadeUp>

              <div ref={useCasesRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                {yubiKeyUseCases.map((item, i) => (
                  <UseCaseCard key={i} {...item} index={i} inView={useCasesInView} />
                ))}
              </div>

              {/* ══ SECTION 7 — Ten Times Trust ══════════════════════════ */}
              <SectionHeading id="ten-times-trust">What Is Ten Times Trust and Why Does Digital Trust Matter?</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Yubico's{" "}
                    <em>Imagine an Internet That Protects Us, Even When We Make Mistakes</em>{" "}
                    article introduces the Ten Times Trust initiative — a vision for making
                    the internet significantly safer through collaboration, stronger
                    authentication standards, secure software and improved digital trust.
                  </p>
                  <p className="mt-4">
                    One important message is that online safety should not depend entirely
                    on individuals avoiding every mistake. Technology providers and
                    organisations also have a responsibility to design systems that protect
                    users against common security threats. For enterprises, this translates
                    into practical security priorities:
                  </p>
                </Prose>
              </FadeUp>

              <FadeUp delay={0.05} className="my-8">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {tenTimesTrustItems.map((item, i) => (
                    <motion.div key={i}
                      className="p-4 rounded-xl border border-[#e5e5ea] bg-[#f9f9fb] flex items-start gap-2.5"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, ease, delay: 0.04 + i * 0.06 }}>
                      <Zap className="w-4 h-4 text-[#1d1d1f] mt-0.5 flex-shrink-0" />
                      <p className="text-[13px] font-semibold text-[#1d1d1f] leading-snug">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </FadeUp>

              {/* ══ SECTION 8 — Implementation ════════════════════════════ */}
              <SectionHeading id="implementation">How Businesses Can Implement Phishing-Resistant Authentication</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Introducing hardware security keys across an organisation requires
                    planning beyond simply distributing devices. A structured implementation
                    helps strengthen identity security without unnecessarily complicating
                    employee workflows.
                  </p>
                </Prose>
              </FadeUp>

              <div ref={stepsRef} className="divide-y divide-[#e5e5ea] border-t border-[#e5e5ea] my-8">
                {implementationSteps.map(({ title, detail }, i) => (
                  <motion.div key={i}
                    className="flex gap-6 sm:gap-8 py-6"
                    initial={{ opacity: 0, x: -16 }}
                    animate={stepsInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, ease, delay: 0.05 + i * 0.07 }}>
                    <div className="flex-shrink-0 w-10 sm:w-12">
                      <span className="text-[40px] sm:text-[52px] font-black leading-none text-[#e5e5ea] select-none" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-[16px] sm:text-[17px] font-bold text-[#1d1d1f] mb-1">{title}</p>
                      <p className="text-[14px] sm:text-[15px] text-[#6e6e73] leading-relaxed">{detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* ══ SECTION 9 — Sniper ════════════════════════════════════ */}
              <SectionHeading id="sniper">How Sniper Helps Businesses Implement Yubico Authentication Solutions</SectionHeading>

              <FadeUp>
                <Prose>
                  <p>
                    Strengthening enterprise identity security requires the right authentication
                    technology, application compatibility assessment and deployment planning.
                    Sniper Systems &amp; Solutions is a{" "}
                    <strong>Yubico Authorized Partner in India</strong>, helping organisations
                    evaluate and implement hardware-backed authentication and passwordless
                    security solutions.
                  </p>
                </Prose>
              </FadeUp>

              <div ref={servicesRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                {sniperServices.map((s, i) => (
                  <UseCaseCard key={i} {...s} index={i} inView={servicesInView} />
                ))}
              </div>

              <FadeUp delay={0.05} className="my-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 sm:p-6 rounded-2xl border border-[#e5e5ea] bg-[#f9f9fb]">
                  <div className="w-10 h-10 rounded-xl bg-[#1d1d1f] flex items-center justify-center flex-shrink-0">
                    <Key className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-bold text-[#1d1d1f] mb-0.5">Yubico Authorized Partner · India</p>
                    <p className="text-[13px] text-[#6e6e73]">YubiKey consulting, enterprise deployment, IAM integration, training and ongoing support for phishing-resistant authentication across India.</p>
                  </div>
                  <a
                    href="/partners/yubico"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0066cc] hover:underline underline-offset-2 whitespace-nowrap flex-shrink-0"
                  >
                    Explore Yubico Solutions <ArrowRight className="w-3.5 h-3.5" />
                  </a>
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
                    Strengthen your enterprise identity security
                  </p>
                  <h2 className="text-[28px] sm:text-[36px] font-black leading-tight mb-4">
                    Planning to Move Beyond Passwords and OTP MFA?
                  </h2>
                  <p className="text-[16px] text-[#aeaeb2] max-w-xl mx-auto mb-8 leading-relaxed">
                    Contact Sniper to explore YubiKey, passwordless authentication and
                    enterprise phishing-resistant MFA solutions for your organisation.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-[#1d1d1f] font-semibold rounded-full hover:bg-[#f5f5f7] transition-colors text-[15px]"
                    >
                      Get in touch <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="/partners/yubico"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-[#3d3d3f] text-white font-semibold rounded-full hover:border-white transition-colors text-[15px]"
                    >
                      Explore Yubico Solutions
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

export default BlogAH;
