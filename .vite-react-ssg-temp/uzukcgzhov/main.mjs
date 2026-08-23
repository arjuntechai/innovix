import * as Sentry from "@sentry/react";
import { Head, ViteReactSSG } from "vite-react-ssg";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Navigate, Outlet, useNavigate, useLocation, Link, useParams } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import toast, { Toaster } from "react-hot-toast";
import { createContext, useContext, useState, useEffect, useRef, useId, forwardRef, useCallback } from "react";
import { useReducedMotion, useScroll, useTransform, motion, AnimatePresence, useSpring } from "framer-motion";
import { ArrowRight, Check, Minus, Search, Unlink, Pencil, X, Mail, Lock, Loader2, LogOut, LayoutDashboard, Users, Briefcase, FolderKanban, Receipt, Settings, Plus, ArrowLeft, Building2, Calendar, CheckCircle2 } from "lucide-react";
import { createPortal } from "react-dom";
const AuthContext = createContext({
  user: null,
  session: null,
  profile: null,
  loading: true,
  signOut: async () => {
  }
});
const useAuth = () => useContext(AuthContext);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(false);
  }, []);
  const signOut = async () => {
    setUser(null);
    setSession(null);
    setProfile(null);
  };
  return /* @__PURE__ */ jsx(AuthContext.Provider, { value: { user, session, profile, loading, signOut }, children });
};
function ProtectedRoute() {
  const { user, profile, loading } = useAuth();
  if (loading) {
    return /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-[#0A0A0A] flex items-center justify-center text-[#E8E8E8]", children: /* @__PURE__ */ jsx("div", { className: "animate-pulse", children: "Loading..." }) });
  }
  if (!user) {
    return /* @__PURE__ */ jsx(Navigate, { to: "/login", replace: true });
  }
  if ((profile == null ? void 0 : profile.role) !== "admin") {
    return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-[#E8E8E8]", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-display mb-4", children: "Access Denied" }),
      /* @__PURE__ */ jsx("p", { className: "text-gray-400", children: "You must be an admin to view this page." })
    ] });
  }
  return /* @__PURE__ */ jsx(Outlet, {});
}
const site = {
  name: "Innovix Designs",
  domain: "innovixdesigns.com",
  url: "https://innovixdesigns.com/",
  email: "hello@innovixdesigns.com",
  location: "Melbourne, Australia",
  checklistUrl: "/website-conversion-audit-checklist.pdf"
};
const header = {
  wordmark: "Innovix Designs"
};
const hero = {
  headlinePrimary: "Your website gets visitors.",
  headlineSecondary: "It just doesn't get you anything else.",
  subheadline: "A website that doesn't convert isn't a design problem — it's an operational one. We fix the disconnect between what your business does and what your website communicates.",
  cta: "Request a Website Review"
};
const forWhom = {
  eyebrow: "",
  forTitle: "This is for you if:",
  forItems: [
    "You run a real business with real operations",
    "You have traffic but your website isn’t generating inquiries",
    "You're a founder who knows something is off but can't pinpoint it",
    "You want a website that works as a business tool, not a brochure"
  ],
  notForTitle: "This isn't for you if:",
  notForItems: [
    "You're not ready to think seriously about your business positioning",
    "You expect a new website to instantly flood you with leads",
    "You want a quick template swap with no strategic thinking",
    "You're looking for the cheapest option available"
  ]
};
const howItWorks = {
  steps: [
    {
      number: "01",
      label: "Understand",
      icon: "search",
      description: "We map how your business actually works — your offers, your audience, your current gaps."
    },
    {
      number: "02",
      label: "Diagnose",
      icon: "unlink",
      description: "We identify exactly why your website isn’t converting — messaging, structure, clarity, or trust signals."
    },
    {
      number: "03",
      label: "Design Together",
      icon: "pencil",
      description: "We build a website that reflects your business accurately and moves visitors toward a decision."
    },
    {
      number: "04",
      label: "Hand Off with Confidence",
      icon: "check",
      description: "You receive a website you understand, can speak to, and that works without you explaining it."
    }
  ]
};
const howWeThink = {
  eyebrow: "HOW WE THINK",
  headline: "We treat your website like an operational system, not a creative project.",
  pillars: [
    {
      title: "Clarity before design",
      description: "We don't open a design tool until we understand what your business needs to communicate and to whom."
    },
    {
      title: "Structure drives conversion",
      description: "Most websites fail because of how they're structured, not how they look. We fix the architecture first."
    },
    {
      title: "You stay in control",
      description: "Every decision is explained. You'll never receive something you don't understand or can't defend."
    }
  ]
};
const leadMagnet = {
  eyebrow: "FREE RESOURCE",
  headline: "Not sure where your website is failing? Start here.",
  description: "Download the Website Conversion Audit Checklist — a straightforward diagnostic used to identify the exact reasons a website loses leads. No fluff, no sales pitch inside.",
  cta: "Download the Free Checklist",
  checklistFileName: "Website Conversion Audit Checklist"
};
const whatHappensNext = {
  headline: "Here's exactly what happens after you reach out.",
  steps: [
    { title: "You submit the form", detail: "Takes 60 seconds. No lengthy questionnaires." },
    { title: "We review your website", detail: "Before we speak, we look at what you have and form an honest view." },
    { title: "Short intro call", detail: "20–30 minutes. No pitch, no pressure. We ask questions and listen." },
    { title: "You receive clear recommendations", detail: "Specific, honest, and relevant to your business. Not a generic report." },
    { title: "You decide what to do next", detail: "There's no obligation. If it makes sense to work together, we'll talk about it then." }
  ]
};
const finalCta = {
  headline: "If your website should be doing more, let’s find out why it isn’t.",
  supporting: "One conversation. No commitment. Just clarity.",
  cta: "Request a Website Review"
};
const footer = {
  copyrightLabel: "Innovix Designs",
  privacyLink: "Privacy Policy"
};
const leadModal = {
  "review-request": {
    heading: "Let's start the conversation",
    subtext: "Fill in the basics. We'll review your website and reach out within 1–2 business days.",
    submitLabel: "Send My Request",
    reassurance: "No sales calls. No spam. Just a straightforward conversation.",
    successHeading: "Request received",
    successBody: "We'll review your site and get back to you within 1–2 business days.",
    successClose: "Close"
  },
  checklist: {
    heading: "Get the Website Conversion Audit Checklist",
    subtext: "Enter your email and we'll send it straight to you.",
    submitLabel: "Send Me the Checklist",
    successHeading: "Here's your checklist",
    successBody: "Download it below — it’s yours to keep.",
    successDownload: "Download the checklist",
    successClose: "Close"
  },
  fields: {
    fullName: "Full Name",
    businessName: "Business Name",
    websiteUrl: "Website URL",
    email: "Email Address",
    message: "What's the main thing your website should be doing that it isn't?"
  },
  errors: {
    required: "This field is required.",
    tooShort: "Please enter at least 2 characters.",
    email: "Please enter a valid email address.",
    website: "Please enter a valid website address."
  }
};
const privacyModal = {
  heading: "Privacy Policy",
  lastUpdated: "Last updated: July 2026",
  contactEmail: site.email,
  paragraphs: [
    "Innovix Designs collects the information you provide through the forms on this site: your name, business name, website address, email address, and any optional message you choose to include.",
    "This information is collected so we can respond to your enquiry and, when you request it, send you the Website Conversion Audit Checklist.",
    "Your details are not sold or shared with third parties.",
    "If you would like your details deleted, email hello@innovixdesigns.com and we will remove them from our records."
  ]
};
const base = "inline-flex items-center justify-center font-sans font-semibold tracking-tight rounded-md transition-colors duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] disabled:cursor-not-allowed";
const variants = {
  accent: "bg-accent text-[#0A0A0A] px-8 py-4 hover:bg-accent-hover active:bg-accent-active",
  ghost: "text-[#6B6B6B] hover:text-accent px-2 py-1 text-xs"
};
function Button({
  variant = "accent",
  fullWidth = false,
  showArrow = true,
  className = "",
  children,
  ...rest
}) {
  const width = fullWidth ? "w-full" : "";
  const isAccent = variant === "accent";
  return /* @__PURE__ */ jsxs("button", { className: `${base} ${variants[variant]} ${width} group ${className}`.trim(), ...rest, children: [
    /* @__PURE__ */ jsx("span", { children }),
    isAccent && showArrow && /* @__PURE__ */ jsx(ArrowRight, { size: 16, className: "ml-2 transition-transform duration-200 group-hover:translate-x-1 flex-shrink-0" })
  ] });
}
function Header({ onCta }) {
  return /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-40 backdrop-blur-md bg-[#0A0A0A]/75 border-b border-white/5", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between", children: [
    /* @__PURE__ */ jsx("p", { className: "text-base font-semibold tracking-tight text-[#E8E8E8]", children: header.wordmark }),
    /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-8", children: [
      /* @__PURE__ */ jsx("a", { href: "#process", className: "text-sm text-[#A0A0A0] hover:text-[#E8E8E8] transition-colors duration-200", children: "Process" }),
      /* @__PURE__ */ jsx("a", { href: "#philosophy", className: "text-sm text-[#A0A0A0] hover:text-[#E8E8E8] transition-colors duration-200", children: "Philosophy" }),
      /* @__PURE__ */ jsx("a", { href: "#next-steps", className: "text-sm text-[#A0A0A0] hover:text-[#E8E8E8] transition-colors duration-200", children: "Next Steps" }),
      onCta && /* @__PURE__ */ jsx(Button, { onClick: onCta, className: "px-4 py-2 text-sm min-h-[36px]", children: "Request Review" })
    ] })
  ] }) });
}
function Hero({ onCta }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollCueOpacity = useTransform(scrollY, [0, 80], [1, 0]);
  const containerVariants = prefersReducedMotion ? { hidden: { opacity: 1 }, visible: { opacity: 1 } } : {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15
      }
    }
  };
  const itemVariants = prefersReducedMotion ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } } : {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };
  return /* @__PURE__ */ jsxs(
    "section",
    {
      "aria-label": "Introduction",
      className: "bg-[#0A0A0A] flex items-center min-h-[100svh] relative overflow-hidden",
      children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none opacity-[0.03]",
            style: {
              backgroundImage: "radial-gradient(circle, #9CAF88 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }
          }
        ),
        !prefersReducedMotion ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(
            motion.div,
            {
              className: "absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#9CAF88]/4 rounded-full blur-[120px] pointer-events-none mix-blend-screen",
              animate: {
                x: [0, 30, -20, 0],
                y: [0, -25, 20, 0],
                scale: [1, 1.1, 0.95, 1]
              },
              transition: {
                duration: 28,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }
          ),
          /* @__PURE__ */ jsx(
            motion.div,
            {
              className: "absolute bottom-[15%] right-[5%] w-[400px] h-[400px] bg-[#9CAF88]/3 rounded-full blur-[100px] pointer-events-none mix-blend-screen",
              animate: {
                x: [0, -25, 35, 0],
                y: [0, 20, -15, 0],
                scale: [1, 0.9, 1.05, 1]
              },
              transition: {
                duration: 22,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }
            }
          ),
          /* @__PURE__ */ jsx(
            motion.div,
            {
              className: "absolute top-[40%] right-[25%] w-[300px] h-[300px] bg-[#9CAF88]/5 rounded-full blur-[90px] pointer-events-none mix-blend-screen",
              animate: {
                x: [0, 15, -10, 0],
                y: [0, -10, 15, 0],
                scale: [1, 1.15, 0.9, 1]
              },
              transition: {
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 4
              }
            }
          )
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("div", { className: "absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#9CAF88]/4 rounded-full blur-[120px] pointer-events-none mix-blend-screen" }),
          /* @__PURE__ */ jsx("div", { className: "absolute bottom-[15%] right-[5%] w-[400px] h-[400px] bg-[#9CAF88]/3 rounded-full blur-[100px] pointer-events-none mix-blend-screen" }),
          /* @__PURE__ */ jsx("div", { className: "absolute top-[40%] right-[25%] w-[300px] h-[300px] bg-[#9CAF88]/5 rounded-full blur-[90px] pointer-events-none mix-blend-screen" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "max-w-6xl mx-auto px-6 md:px-8 w-full relative z-10", children: /* @__PURE__ */ jsxs(
          motion.div,
          {
            className: "max-w-4xl",
            variants: containerVariants,
            initial: "hidden",
            animate: "visible",
            children: [
              /* @__PURE__ */ jsxs(
                motion.h1,
                {
                  className: "font-display text-[2.75rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-0.035em] sm:tracking-[-0.045em]",
                  variants: itemVariants,
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "text-[#E8E8E8] block", children: hero.headlinePrimary }),
                    /* @__PURE__ */ jsx("span", { className: "text-accent/75 block font-light italic mt-3 text-[0.88em]", children: hero.headlineSecondary })
                  ]
                }
              ),
              /* @__PURE__ */ jsx(
                motion.p,
                {
                  className: "mt-8 max-w-[60ch] text-base md:text-lg lg:text-xl leading-relaxed text-[#A0A0A0]",
                  variants: itemVariants,
                  children: hero.subheadline
                }
              ),
              /* @__PURE__ */ jsx(motion.div, { className: "mt-10", variants: itemVariants, children: /* @__PURE__ */ jsx(Button, { onClick: onCta, className: "group", children: hero.cta }) })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxs(
          motion.div,
          {
            className: "absolute bottom-8 left-1/2 flex flex-col items-center gap-1.5 pointer-events-none z-10",
            style: { x: "-50%", opacity: scrollCueOpacity },
            children: [
              /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-[0.25em] text-[#5A5A5A] font-sans", children: "Scroll" }),
              /* @__PURE__ */ jsx("div", { className: "w-1.5 h-6 rounded-full border border-[#2A2A2A] flex justify-center p-0.5", children: !prefersReducedMotion ? /* @__PURE__ */ jsx(
                motion.div,
                {
                  className: "w-0.5 h-1.5 bg-accent rounded-full",
                  animate: { y: [0, 8, 0] },
                  transition: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                }
              ) : /* @__PURE__ */ jsx("div", { className: "w-0.5 h-1.5 bg-accent rounded-full" }) })
            ]
          }
        )
      ]
    }
  );
}
function Section({
  id,
  ariaLabel,
  ariaLabelledBy,
  background = "bg-[#0A0A0A]",
  className = "",
  children
}) {
  const prefersReducedMotion = useReducedMotion();
  const variants2 = prefersReducedMotion ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } } : {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };
  return /* @__PURE__ */ jsx(
    "section",
    {
      id,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      className: `${background} py-24 md:py-32 border-t border-accent/10`,
      children: /* @__PURE__ */ jsx(
        motion.div,
        {
          className: `max-w-6xl mx-auto px-6 md:px-8 ${className}`.trim(),
          variants: variants2,
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: true, amount: 0.2 },
          children
        }
      )
    }
  );
}
function ForWhom() {
  return /* @__PURE__ */ jsx(
    Section,
    {
      background: "bg-[#0A0A0A]",
      ariaLabel: "Who this is for and who it isn't for",
      children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden group rounded-lg bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#2A2A2A] p-8 md:p-10 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.455)]", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" }),
          /* @__PURE__ */ jsx("h3", { className: "text-xl md:text-2xl font-semibold tracking-tight text-[#E8E8E8]", children: forWhom.forTitle }),
          /* @__PURE__ */ jsx("ul", { className: "mt-6 space-y-4", children: forWhom.forItems.map((item) => /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(
              Check,
              {
                size: 20,
                "aria-hidden": "true",
                className: "flex-shrink-0 mt-1 text-accent"
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "text-base md:text-lg leading-relaxed text-[#A0A0A0]", children: item })
          ] }, item)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden group rounded-lg bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#2A2A2A] p-8 md:p-10 transition-all duration-300 hover:border-neutral-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.455)]", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-[#6B6B6B] opacity-0 transition-opacity duration-300 group-hover:opacity-100" }),
          /* @__PURE__ */ jsx("h3", { className: "text-xl md:text-2xl font-semibold tracking-tight text-[#E8E8E8]", children: forWhom.notForTitle }),
          /* @__PURE__ */ jsx("ul", { className: "mt-6 space-y-4", children: forWhom.notForItems.map((item) => /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(
              Minus,
              {
                size: 20,
                "aria-hidden": "true",
                className: "flex-shrink-0 mt-1 text-[#6B6B6B]"
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "text-base md:text-lg leading-relaxed text-[#A0A0A0]", children: item })
          ] }, item)) })
        ] })
      ] })
    }
  );
}
const ICONS = {
  search: Search,
  unlink: Unlink,
  pencil: Pencil,
  check: Check
};
function HowItWorks({ id }) {
  const prefersReducedMotion = useReducedMotion();
  const { steps } = howItWorks;
  return /* @__PURE__ */ jsxs(Section, { id, background: "bg-[#111111]", ariaLabel: "How it works", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl lg:text-5xl leading-[1.15] font-semibold tracking-tight text-[#E8E8E8] max-w-[65ch]", children: "How it works" }),
    /* @__PURE__ */ jsxs("div", { className: "mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-4 gap-x-6 gap-y-12 relative", children: [
      /* @__PURE__ */ jsx(
        motion.div,
        {
          "aria-hidden": "true",
          className: "hidden md:block absolute left-0 right-0 top-7 h-px bg-[#2A2A2A] origin-left",
          initial: prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 },
          whileInView: { scaleX: 1 },
          viewport: { once: true, amount: 0.5 },
          transition: { duration: 0.8, ease: "easeInOut", delay: 0.15 }
        }
      ),
      steps.map((step, index) => {
        const Icon = ICONS[step.icon] ?? Search;
        const cardVariants = prefersReducedMotion ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } } : {
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut", delay: index * 0.12 }
          }
        };
        return /* @__PURE__ */ jsxs(
          motion.div,
          {
            className: "relative",
            variants: cardVariants,
            initial: "hidden",
            whileInView: "visible",
            viewport: { once: true, amount: 0.2 },
            children: [
              index < steps.length - 1 && /* @__PURE__ */ jsx(
                motion.div,
                {
                  "aria-hidden": "true",
                  className: "md:hidden absolute left-7 top-14 -bottom-12 w-px bg-[#2A2A2A] origin-top",
                  initial: prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 },
                  whileInView: { scaleY: 1 },
                  viewport: { once: true },
                  transition: { duration: 0.6, ease: "easeInOut", delay: index * 0.1 }
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4 md:block group", children: [
                /* @__PURE__ */ jsx("div", { className: "relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-[#1A1A1A] border border-[#2A2A2A] transition-all duration-300 group-hover:border-accent group-hover:shadow-[0_0_12px_rgba(156,175,136,0.15)]", children: /* @__PURE__ */ jsx(Icon, { size: 22, "aria-hidden": "true", className: "text-accent transition-transform duration-300 group-hover:scale-110" }) }),
                /* @__PURE__ */ jsxs("div", { className: "md:mt-6", children: [
                  /* @__PURE__ */ jsx("p", { className: "font-display italic font-light text-accent/30", children: step.number }),
                  /* @__PURE__ */ jsx("h3", { className: "mt-2 text-xl md:text-2xl font-semibold tracking-tight text-[#E8E8E8]", children: step.label }),
                  /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-[65ch] text-base md:text-lg leading-relaxed text-[#A0A0A0]", children: step.description })
                ] })
              ] })
            ]
          },
          step.number
        );
      })
    ] })
  ] });
}
function HowWeThink({ id }) {
  const prefersReducedMotion = useReducedMotion();
  const { pillars } = howWeThink;
  const containerVariants = prefersReducedMotion ? { hidden: { opacity: 1 }, visible: { opacity: 1 } } : {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = prefersReducedMotion ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } } : {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };
  return /* @__PURE__ */ jsxs(
    Section,
    {
      id,
      background: "bg-[#0A0A0A]",
      ariaLabel: "How we think",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mx-auto text-center flex flex-col items-center", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative pb-2 mb-5", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-[0.12em] font-medium text-[#6B6B6B]", children: howWeThink.eyebrow }),
            !prefersReducedMotion ? /* @__PURE__ */ jsx(
              motion.span,
              {
                className: "absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-center",
                initial: { scaleX: 0 },
                whileInView: { scaleX: 1 },
                viewport: { once: true },
                transition: { duration: 0.8, ease: "easeOut", delay: 0.2 }
              }
            ) : /* @__PURE__ */ jsx("span", { className: "absolute bottom-0 left-0 right-0 h-[2px] bg-accent" })
          ] }),
          /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl lg:text-5xl leading-[1.15] font-semibold tracking-tight text-[#E8E8E8]", children: howWeThink.headline })
        ] }),
        /* @__PURE__ */ jsx(
          motion.div,
          {
            className: "mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6",
            variants: containerVariants,
            initial: "hidden",
            whileInView: "visible",
            viewport: { once: true, amount: 0.1 },
            children: pillars.map((pillar) => /* @__PURE__ */ jsxs(
              motion.div,
              {
                variants: itemVariants,
                className: "rounded-lg bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#2A2A2A] p-8 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.455)] relative overflow-hidden group",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" }),
                  /* @__PURE__ */ jsx("h3", { className: "text-xl md:text-2xl font-semibold tracking-tight text-[#E8E8E8]", children: pillar.title }),
                  /* @__PURE__ */ jsx("p", { className: "mt-4 max-w-[65ch] text-base md:text-lg leading-relaxed text-[#A0A0A0]", children: pillar.description })
                ]
              },
              pillar.title
            ))
          }
        )
      ]
    }
  );
}
function LeadMagnet({ onCta }) {
  const prefersReducedMotion = useReducedMotion();
  return /* @__PURE__ */ jsx(Section, { background: "bg-[#111111]", ariaLabel: "Free resource", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative pb-2 mb-5", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-[0.12em] font-medium text-[#6B6B6B]", children: leadMagnet.eyebrow }),
        !prefersReducedMotion ? /* @__PURE__ */ jsx(
          motion.span,
          {
            className: "absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-center",
            initial: { scaleX: 0 },
            whileInView: { scaleX: 1 },
            viewport: { once: true },
            transition: { duration: 0.8, ease: "easeOut", delay: 0.2 }
          }
        ) : /* @__PURE__ */ jsx("span", { className: "absolute bottom-0 left-0 right-0 h-[2px] bg-accent" })
      ] }),
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl lg:text-5xl leading-[1.15] font-semibold tracking-tight text-[#E8E8E8]", children: leadMagnet.headline }),
      /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-[65ch] text-base md:text-lg leading-relaxed text-[#A0A0A0]", children: leadMagnet.description }),
      /* @__PURE__ */ jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsx(Button, { onClick: onCta, children: leadMagnet.cta }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-center lg:justify-end", children: /* @__PURE__ */ jsxs("div", { className: "relative w-full max-w-[310px] aspect-[4/5] bg-gradient-to-b from-[#181818] to-[#0E0E0E] rounded-lg border border-[#2A2A2A] shadow-[0_25px_60px_rgba(0,0,0,0.6)] group", children: [
      /* @__PURE__ */ jsx(
        motion.div,
        {
          className: "absolute inset-0 bg-gradient-to-b from-[#1A1A1A] to-[#121212] rounded-lg border border-[#2A2A2A]",
          initial: prefersReducedMotion ? {} : { x: 0, y: 0, rotate: 0 },
          whileHover: prefersReducedMotion ? {} : { x: 8, y: -8, rotate: 3 },
          transition: { duration: 0.4, ease: "easeOut" }
        }
      ),
      /* @__PURE__ */ jsx(
        motion.div,
        {
          className: "absolute inset-0 bg-gradient-to-b from-[#1C1C1C] to-[#141414] rounded-lg border border-[#2A2A2A]",
          initial: prefersReducedMotion ? {} : { x: 0, y: 0, rotate: 0 },
          whileHover: prefersReducedMotion ? {} : { x: 16, y: -16, rotate: 6 },
          transition: { duration: 0.4, ease: "easeOut" }
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "relative h-full p-6 flex flex-col", children: [
        /* @__PURE__ */ jsx("div", { className: "h-3 w-12 bg-accent/20 rounded mb-4" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx("div", { className: "h-2 w-full bg-[#2A2A2A] rounded" }),
          /* @__PURE__ */ jsx("div", { className: "h-2 w-4/5 bg-[#2A2A2A] rounded" }),
          /* @__PURE__ */ jsx("div", { className: "h-2 w-3/5 bg-[#2A2A2A] rounded" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-6 space-y-3 flex-1", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "w-4 h-4 rounded border border-accent/40 flex-shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxs("div", { className: "flex-1 space-y-1", children: [
            /* @__PURE__ */ jsx("div", { className: "h-2 w-full bg-[#2A2A2A]/60 rounded" }),
            /* @__PURE__ */ jsx("div", { className: "h-2 w-2/3 bg-[#2A2A2A]/40 rounded" })
          ] })
        ] }, i)) }),
        /* @__PURE__ */ jsx("div", { className: "mt-6 pt-4 border-t border-[#2A2A2A]/50", children: /* @__PURE__ */ jsx("div", { className: "h-2 w-1/2 bg-accent/30 rounded" }) })
      ] })
    ] }) })
  ] }) });
}
function WhatHappensNext({ id }) {
  const prefersReducedMotion = useReducedMotion();
  const { steps } = whatHappensNext;
  const containerVariants = prefersReducedMotion ? { hidden: { opacity: 1 }, visible: { opacity: 1 } } : {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };
  const itemVariants = prefersReducedMotion ? { hidden: { opacity: 1, x: 0 }, visible: { opacity: 1, x: 0 } } : {
    hidden: { opacity: 0, x: -12 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };
  return /* @__PURE__ */ jsx(
    Section,
    {
      id,
      background: "bg-[#0A0A0A]",
      ariaLabel: "What happens next",
      children: /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mx-auto", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl lg:text-5xl leading-[1.15] font-semibold tracking-tight text-[#E8E8E8] text-center", children: whatHappensNext.headline }),
        /* @__PURE__ */ jsx(
          motion.ol,
          {
            className: "mt-14 md:mt-20 space-y-8 md:space-y-10",
            variants: containerVariants,
            initial: "hidden",
            whileInView: "visible",
            viewport: { once: true, amount: 0.15 },
            children: steps.map((step, index) => /* @__PURE__ */ jsxs(
              motion.li,
              {
                variants: itemVariants,
                className: "flex gap-5 md:gap-6 group",
                children: [
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: "flex-shrink-0 font-display italic font-light text-accent/30 transition-colors duration-300 group-hover:text-accent/50 tabular-nums mt-1 w-8",
                      "aria-hidden": "true",
                      children: String(index + 1).padStart(2, "0")
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("h3", { className: "text-xl md:text-2xl font-semibold tracking-tight text-[#E8E8E8] transition-colors duration-300 group-hover:text-accent/90", children: step.title }),
                    /* @__PURE__ */ jsx("p", { className: "mt-2 max-w-[65ch] text-base md:text-lg leading-relaxed text-[#A0A0A0]", children: step.detail })
                  ] })
                ]
              },
              step.title
            ))
          }
        )
      ] })
    }
  );
}
function FinalCta({ onCta }) {
  const prefersReducedMotion = useReducedMotion();
  const variants2 = prefersReducedMotion ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } } : {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };
  return /* @__PURE__ */ jsxs(
    "section",
    {
      "aria-label": "Final call to action",
      className: "bg-[#111111] border-t border-[#1F1F1F] py-24 md:py-32 relative overflow-hidden",
      children: [
        /* @__PURE__ */ jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-accent/5 rounded-full blur-[110px] pointer-events-none mix-blend-screen" }),
        /* @__PURE__ */ jsx(
          motion.div,
          {
            className: "max-w-6xl mx-auto px-6 md:px-8 relative z-10",
            variants: variants2,
            initial: "hidden",
            whileInView: "visible",
            viewport: { once: true, amount: 0.2 },
            children: /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mx-auto text-center", children: [
              /* @__PURE__ */ jsx("h2", { className: "font-display text-[2.5rem] leading-[1.08] sm:text-5xl md:text-6xl lg:text-7xl tracking-[-0.01em] text-[#E8E8E8]", children: finalCta.headline }),
              /* @__PURE__ */ jsx("p", { className: "mt-6 text-base md:text-lg leading-relaxed text-[#A0A0A0]", children: finalCta.supporting }),
              /* @__PURE__ */ jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsx(Button, { onClick: onCta, children: finalCta.cta }) })
            ] })
          }
        )
      ]
    }
  );
}
function Footer({ onPrivacy }) {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  return /* @__PURE__ */ jsx("footer", { className: "bg-[#0A0A0A] border-t border-[#1F1F1F]", children: /* @__PURE__ */ jsx("div", { className: "max-w-6xl mx-auto px-6 md:px-8 py-8", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center md:justify-between gap-3", children: [
    /* @__PURE__ */ jsxs("p", { className: "text-xs text-[#6B6B6B]", children: [
      "© ",
      year,
      " ",
      footer.copyrightLabel,
      " — ",
      site.location
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center gap-1 md:gap-3", children: [
      /* @__PURE__ */ jsx(
        "a",
        {
          href: `mailto:${site.email}`,
          className: "inline-flex items-center justify-center font-sans font-semibold tracking-tight rounded-md transition-colors duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] text-[#6B6B6B] hover:text-accent px-2 py-1 text-xs self-start md:self-auto",
          children: site.email
        }
      ),
      /* @__PURE__ */ jsx("span", { className: "hidden md:inline text-[#6B6B6B]", children: "·" }),
      /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: onPrivacy, className: "self-start md:self-auto", children: footer.privacyLink })
    ] })
  ] }) }) });
}
const FOCUSABLE = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Modal({
  open,
  onClose,
  heading,
  subtext,
  headingId,
  maxWidth = "max-w-[480px]",
  children
}) {
  const cardRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previouslyFocused = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const generatedHeadingId = useId();
  const resolvedHeadingId = headingId ?? generatedHeadingId;
  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && cardRef.current) {
        const focusables = Array.from(
          cardRef.current.querySelectorAll(FOCUSABLE)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => {
      const headingEl = document.getElementById(resolvedHeadingId);
      if (headingEl && "focus" in headingEl) {
        headingEl.focus();
      } else if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      }
    }, 30);
    return () => {
      var _a, _b;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      (_b = (_a = previouslyFocused.current) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
    };
  }, [open, onClose, resolvedHeadingId]);
  const overlayVariants = prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } };
  const cardVariants = prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.2 } } };
  return createPortal(
    /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(
      motion.div,
      {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/65",
        variants: overlayVariants,
        initial: "hidden",
        animate: "visible",
        exit: "hidden",
        onMouseDown: (e) => {
          if (e.target === e.currentTarget) onClose();
        },
        children: /* @__PURE__ */ jsxs(
          motion.div,
          {
            ref: cardRef,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": resolvedHeadingId,
            className: `relative w-full ${maxWidth} max-h-[90svh] overflow-y-auto rounded-lg bg-[#111111] border border-[#2A2A2A]`,
            variants: cardVariants,
            initial: "hidden",
            animate: "visible",
            exit: "hidden",
            children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  ref: closeButtonRef,
                  type: "button",
                  onClick: onClose,
                  "aria-label": "Close",
                  className: "absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md text-[#A0A0A0] transition-colors hover:text-[#E8E8E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]",
                  children: /* @__PURE__ */ jsx(X, { size: 18, "aria-hidden": "true" })
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "px-6 py-8 md:px-8", children: [
                /* @__PURE__ */ jsx(
                  "h3",
                  {
                    id: resolvedHeadingId,
                    tabIndex: -1,
                    className: "pr-8 text-xl md:text-2xl font-semibold tracking-tight text-[#E8E8E8] outline-none",
                    children: heading
                  }
                ),
                subtext && /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-[#A0A0A0] leading-relaxed", children: subtext }),
                /* @__PURE__ */ jsx("div", { className: subtext ? "mt-6" : "mt-4", children })
              ] })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const inputBase = "w-full rounded-md bg-[#0A0A0A] border border-[#2A2A2A] px-4 py-3 text-[#E8E8E8] placeholder:text-[#5A5A5A] transition-all duration-300 hover:border-accent/30 focus:border-accent focus:bg-[#0E0E0E] focus:ring-2 focus:ring-accent/20 focus:outline-none min-h-[44px]";
function Label({ htmlFor, children }) {
  return /* @__PURE__ */ jsx("label", { htmlFor, className: "mb-2 block text-sm text-[#A0A0A0]", children });
}
function ErrorText({ id, children }) {
  return /* @__PURE__ */ jsx("p", { id, className: "mt-1.5 text-sm text-[#E0796A]", children });
}
const InputField = forwardRef(
  ({ label, error, errorId, id, className = "", ...rest }, ref) => {
    const describedBy = error ? errorId : void 0;
    return /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(Label, { htmlFor: id, children: label }),
      /* @__PURE__ */ jsx(
        "input",
        {
          ref,
          id,
          "aria-invalid": error ? true : void 0,
          "aria-describedby": describedBy,
          className: `${inputBase} ${error ? "border-[#E0796A]" : ""} ${className}`.trim(),
          ...rest
        }
      ),
      error && /* @__PURE__ */ jsx(ErrorText, { id: errorId, children: error })
    ] });
  }
);
InputField.displayName = "InputField";
const TextareaField = forwardRef(
  ({ label, error, errorId, id, className = "", ...rest }, ref) => {
    const describedBy = error ? errorId : void 0;
    return /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(Label, { htmlFor: id, children: label }),
      /* @__PURE__ */ jsx(
        "textarea",
        {
          ref,
          id,
          "aria-invalid": error ? true : void 0,
          "aria-describedby": describedBy,
          className: `${inputBase} resize-none ${error ? "border-[#E0796A]" : ""} ${className}`.trim(),
          ...rest
        }
      ),
      error && /* @__PURE__ */ jsx(ErrorText, { id: errorId, children: error })
    ] });
  }
);
TextareaField.displayName = "TextareaField";
async function submitLead(payload) {
  const data = {
    source: payload.source === "review-request" ? "website_review_request" : payload.source,
    full_name: payload.fullName,
    email: payload.email,
    business_name: payload.businessName,
    website_url: payload.websiteUrl,
    main_goal: payload.message,
    submitted_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  const response = await fetch("/api/lead-review", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    const errorText = await response.text();
    console.error("[submitLead] failed:", response.status, errorText);
    throw new Error("Failed to submit request");
  }
  console.log("[submitLead] success");
}
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emptyForm = {
  fullName: "",
  businessName: "",
  websiteUrl: "",
  email: "",
  message: "",
  company_website: "",
  gdprConsent: false
};
function normaliseUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}
function LeadModal({ open, source, onClose }) {
  const copy = leadModal[source];
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [status, setStatus] = useState("idle");
  const formRef = useRef(null);
  const idPrefix = useId();
  useEffect(() => {
    if (open) {
      setForm(emptyForm);
      setErrors({});
      setAttemptedSubmit(false);
      setStatus("idle");
    }
  }, [open, source]);
  const isChecklist = source === "checklist";
  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (attemptedSubmit) {
      setErrors((prev) => ({ ...prev, [key]: validateField(key, value) }));
    }
  }
  function validateField(key, value) {
    if (key === "gdprConsent") {
      return value ? void 0 : "Please agree to the privacy policy.";
    }
    const v = (typeof value === "string" ? value : "").trim();
    switch (key) {
      case "fullName":
        if (!v) return leadModal.errors.required;
        if (v.length < 2) return leadModal.errors.tooShort;
        return void 0;
      case "email":
        if (!v) return leadModal.errors.required;
        if (!EMAIL_PATTERN.test(v)) return leadModal.errors.email;
        return void 0;
      case "businessName":
        if (!isChecklist && !v) return leadModal.errors.required;
        return void 0;
      case "websiteUrl":
        if (!isChecklist && !v) return leadModal.errors.required;
        if (v && !/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(normaliseUrl(v))) {
          return leadModal.errors.website;
        }
        return void 0;
      default:
        return void 0;
    }
  }
  function validateAll() {
    const next = {};
    const fields = isChecklist ? ["fullName", "email", "gdprConsent"] : ["fullName", "businessName", "websiteUrl", "email", "gdprConsent"];
    for (const f of fields) {
      const err = validateField(f, form[f]);
      if (err) next[f] = err;
    }
    return next;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setAttemptedSubmit(true);
    if (form.company_website) {
      setStatus("success");
      return;
    }
    const nextErrors = validateAll();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstErrorKey = Object.keys(nextErrors)[0];
      const el = document.getElementById(`${idPrefix}-${firstErrorKey}`);
      el == null ? void 0 : el.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitLead({
        source,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        businessName: isChecklist ? void 0 : form.businessName.trim(),
        websiteUrl: isChecklist ? void 0 : normaliseUrl(form.websiteUrl),
        message: isChecklist ? void 0 : form.message.trim() || void 0,
        company_website: form.company_website
      });
      setStatus("success");
    } catch (error) {
      toast.error("Failed to send request. Please try again later.");
      setStatus("idle");
    }
  }
  const fieldId = (key) => `${idPrefix}-${key}`;
  const errorId = (key) => `${idPrefix}-${key}-error`;
  if (status === "success") {
    return /* @__PURE__ */ jsxs(
      Modal,
      {
        open,
        onClose,
        heading: copy.successHeading,
        headingId: `${idPrefix}-success-heading`,
        children: [
          /* @__PURE__ */ jsx("p", { className: "text-base text-[#A0A0A0] leading-relaxed", children: copy.successBody }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 space-y-3", children: [
            isChecklist && /* @__PURE__ */ jsx(
              "a",
              {
                href: site.checklistUrl,
                download: true,
                className: "inline-flex w-full items-center justify-center font-sans font-semibold tracking-tight rounded-md bg-accent text-[#0A0A0A] px-8 py-4 transition-colors duration-200 hover:bg-accent-hover active:bg-accent-active min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]",
                children: copy.successDownload
              }
            ),
            /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: onClose, fullWidth: true, className: "!px-4 !py-3 !text-sm", children: copy.successClose })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsx(
    Modal,
    {
      open,
      onClose,
      heading: copy.heading,
      subtext: copy.subtext,
      headingId: `${idPrefix}-heading`,
      children: /* @__PURE__ */ jsxs("form", { ref: formRef, onSubmit: handleSubmit, noValidate: true, className: "space-y-5", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            name: "company_website",
            tabIndex: -1,
            autoComplete: "off",
            "aria-hidden": "true",
            value: form.company_website,
            onChange: (e) => setField("company_website", e.target.value),
            className: "absolute -left-[9999px] h-px w-px opacity-0",
            "aria-label": "Do not fill this field"
          }
        ),
        /* @__PURE__ */ jsx(
          InputField,
          {
            id: fieldId("fullName"),
            label: leadModal.fields.fullName,
            type: "text",
            autoComplete: "name",
            inputMode: "text",
            placeholder: "Jane Smith",
            value: form.fullName,
            error: errors.fullName,
            errorId: errorId("fullName"),
            onChange: (e) => setField("fullName", e.target.value),
            onBlur: () => attemptedSubmit && setField("fullName", form.fullName)
          }
        ),
        !isChecklist && /* @__PURE__ */ jsx(
          InputField,
          {
            id: fieldId("businessName"),
            label: leadModal.fields.businessName,
            type: "text",
            autoComplete: "organization",
            inputMode: "text",
            placeholder: "Acme Co",
            value: form.businessName,
            error: errors.businessName,
            errorId: errorId("businessName"),
            onChange: (e) => setField("businessName", e.target.value),
            onBlur: () => attemptedSubmit && setField("businessName", form.businessName)
          }
        ),
        !isChecklist && /* @__PURE__ */ jsx(
          InputField,
          {
            id: fieldId("websiteUrl"),
            label: leadModal.fields.websiteUrl,
            type: "url",
            autoComplete: "url",
            inputMode: "url",
            placeholder: "example.com",
            value: form.websiteUrl,
            error: errors.websiteUrl,
            errorId: errorId("websiteUrl"),
            onChange: (e) => setField("websiteUrl", e.target.value),
            onBlur: () => attemptedSubmit && setField("websiteUrl", form.websiteUrl)
          }
        ),
        /* @__PURE__ */ jsx(
          InputField,
          {
            id: fieldId("email"),
            label: leadModal.fields.email,
            type: "email",
            autoComplete: "email",
            inputMode: "email",
            placeholder: "you@example.com",
            value: form.email,
            error: errors.email,
            errorId: errorId("email"),
            onChange: (e) => setField("email", e.target.value),
            onBlur: () => attemptedSubmit && setField("email", form.email)
          }
        ),
        !isChecklist && /* @__PURE__ */ jsx(
          TextareaField,
          {
            id: fieldId("message"),
            label: leadModal.fields.message,
            rows: 3,
            placeholder: "Optional",
            value: form.message,
            error: errors.message,
            errorId: errorId("message"),
            onChange: (e) => setField("message", e.target.value)
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxs("label", { className: "flex items-start gap-3 cursor-pointer group", children: [
            /* @__PURE__ */ jsx("div", { className: "flex items-center h-5", children: /* @__PURE__ */ jsx(
              "input",
              {
                type: "checkbox",
                id: fieldId("gdprConsent"),
                checked: form.gdprConsent,
                onChange: (e) => setField("gdprConsent", e.target.checked),
                className: "w-4 h-4 border-[#333333] rounded bg-transparent checked:bg-accent checked:border-accent focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-[#0A0A0A] transition-colors",
                "aria-describedby": errors.gdprConsent ? errorId("gdprConsent") : void 0,
                "aria-invalid": !!errors.gdprConsent
              }
            ) }),
            /* @__PURE__ */ jsxs("span", { className: "text-sm text-[#A0A0A0] leading-tight", children: [
              "I agree to Innovix Designs storing my details to respond to my enquiry. See our",
              " ",
              /* @__PURE__ */ jsx("a", { href: "/privacy", className: "text-white hover:text-accent underline transition-colors", children: "Privacy Policy" }),
              "."
            ] })
          ] }),
          errors.gdprConsent && /* @__PURE__ */ jsx("span", { id: errorId("gdprConsent"), className: "text-sm text-red-500 pl-7", children: errors.gdprConsent })
        ] }),
        /* @__PURE__ */ jsx(Button, { type: "submit", fullWidth: true, disabled: status === "sending", children: status === "sending" ? "Sending…" : copy.submitLabel }),
        !isChecklist && /* @__PURE__ */ jsx("p", { className: "text-center text-sm text-[#6B6B6B]", children: copy.reassurance })
      ] })
    }
  );
}
function PrivacyModal({ open, onClose }) {
  const headingId = useId();
  return /* @__PURE__ */ jsx(
    Modal,
    {
      open,
      onClose,
      heading: privacyModal.heading,
      headingId,
      maxWidth: "max-w-2xl",
      children: /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm text-[#6B6B6B]", children: privacyModal.lastUpdated }),
        privacyModal.paragraphs.map((para) => /* @__PURE__ */ jsx("p", { className: "text-sm leading-relaxed text-[#A0A0A0]", children: para }, para)),
        /* @__PURE__ */ jsxs("p", { className: "text-sm leading-relaxed text-[#A0A0A0]", children: [
          "For any privacy questions, email",
          " ",
          /* @__PURE__ */ jsx(
            "a",
            {
              href: `mailto:${privacyModal.contactEmail}`,
              className: "text-accent hover:text-accent-hover underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] rounded",
              children: privacyModal.contactEmail
            }
          ),
          "."
        ] })
      ] })
    }
  );
}
function LandingPage() {
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadSource, setLeadSource] = useState("review-request");
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 1e-3
  });
  const progressScale = prefersReducedMotion ? scrollYProgress : scaleX;
  const openLead = useCallback((source) => {
    setLeadSource(source);
    setLeadOpen(true);
  }, []);
  const closeLead = useCallback(() => setLeadOpen(false), []);
  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);
  const closePrivacy = useCallback(() => setPrivacyOpen(false), []);
  const dummyJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "Validation Question?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Validation Answer."
      }
    }]
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(Head, { children: [
      /* @__PURE__ */ jsx("link", { rel: "canonical", href: "https://innovixdesigns.com/" }),
      /* @__PURE__ */ jsx("script", { type: "application/ld+json", children: JSON.stringify(dummyJsonLd) })
    ] }),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        className: "fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-[9999]",
        style: { scaleX: progressScale }
      }
    ),
    /* @__PURE__ */ jsx(Header, { onCta: () => openLead("review-request") }),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsx(Hero, { onCta: () => openLead("review-request") }),
      /* @__PURE__ */ jsx(ForWhom, {}),
      /* @__PURE__ */ jsx(HowItWorks, { id: "process" }),
      /* @__PURE__ */ jsx(HowWeThink, { id: "philosophy" }),
      /* @__PURE__ */ jsx(LeadMagnet, { onCta: () => openLead("checklist") }),
      /* @__PURE__ */ jsx(WhatHappensNext, { id: "next-steps" }),
      /* @__PURE__ */ jsx(FinalCta, { onCta: () => openLead("review-request") })
    ] }),
    /* @__PURE__ */ jsx(Footer, { onPrivacy: openPrivacy }),
    /* @__PURE__ */ jsx(LeadModal, { open: leadOpen, source: leadSource, onClose: closeLead }),
    /* @__PURE__ */ jsx(PrivacyModal, { open: privacyOpen, onClose: closePrivacy })
  ] });
}
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();
  if (user) {
    navigate("/dashboard");
    return null;
  }
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setTimeout(() => {
      navigate("/dashboard");
    }, 1e3);
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-[#0A0A0A] flex flex-col justify-center py-12 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "sm:mx-auto sm:w-full sm:max-w-md", children: [
      /* @__PURE__ */ jsx("h2", { className: "mt-6 text-center text-4xl font-display text-[#E8E8E8]", children: "Agency Login" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-center text-sm text-gray-400", children: "Sign in to access the dashboard" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-8 sm:mx-auto sm:w-full sm:max-w-md", children: /* @__PURE__ */ jsx("div", { className: "bg-[#111111] border border-[#222] py-8 px-4 shadow sm:rounded-lg sm:px-10", children: /* @__PURE__ */ jsxs("form", { className: "space-y-6", onSubmit: handleLogin, children: [
      error && /* @__PURE__ */ jsx("div", { className: "p-3 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-md", children: error }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "email", className: "block text-sm font-medium text-gray-300", children: "Email address" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-1 relative rounded-md shadow-sm", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: /* @__PURE__ */ jsx(Mail, { className: "h-5 w-5 text-gray-500" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              id: "email",
              name: "email",
              type: "email",
              required: true,
              value: email,
              onChange: (e) => setEmail(e.target.value),
              className: "block w-full pl-10 bg-[#0A0A0A] border border-[#333] rounded-md py-2 text-[#E8E8E8] focus:ring-accent focus:border-accent sm:text-sm",
              placeholder: "admin@innovixdesigns.com"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "password", className: "block text-sm font-medium text-gray-300", children: "Password" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-1 relative rounded-md shadow-sm", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: /* @__PURE__ */ jsx(Lock, { className: "h-5 w-5 text-gray-500" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              id: "password",
              name: "password",
              type: "password",
              required: true,
              value: password,
              onChange: (e) => setPassword(e.target.value),
              className: "block w-full pl-10 bg-[#0A0A0A] border border-[#333] rounded-md py-2 text-[#E8E8E8] focus:ring-accent focus:border-accent sm:text-sm",
              placeholder: "••••••••"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
        "button",
        {
          type: "submit",
          disabled: loading,
          className: "w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-[#0A0A0A] bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:opacity-50 transition-colors",
          children: loading ? /* @__PURE__ */ jsx(Loader2, { className: "h-5 w-5 animate-spin" }) : "Sign in"
        }
      ) })
    ] }) }) })
  ] });
}
const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Leads", href: "/dashboard/leads", icon: Users },
  { name: "Clients", href: "/dashboard/clients", icon: Briefcase },
  { name: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { name: "Invoices", href: "/dashboard/invoices", icon: Receipt },
  { name: "Settings", href: "/dashboard/settings", icon: Settings }
];
function DashboardLayout() {
  const { signOut } = useAuth();
  const location = useLocation();
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-[#0A0A0A] flex", children: [
    /* @__PURE__ */ jsxs("aside", { className: "w-64 border-r border-[#222] bg-[#111] hidden md:flex md:flex-col", children: [
      /* @__PURE__ */ jsxs("div", { className: "h-16 flex items-center px-6 border-b border-[#222]", children: [
        /* @__PURE__ */ jsx(Link, { to: "/", className: "text-2xl font-display text-accent", children: "Innovix" }),
        /* @__PURE__ */ jsx("span", { className: "ml-2 text-xs text-gray-500 uppercase tracking-widest pt-1", children: "Admin" })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "flex-1 px-4 py-6 space-y-1 overflow-y-auto", children: navigation.map((item) => {
        const isActive = location.pathname === item.href || item.href !== "/dashboard" && location.pathname.startsWith(item.href);
        return /* @__PURE__ */ jsxs(
          Link,
          {
            to: item.href,
            className: `flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive ? "bg-accent/10 text-accent" : "text-gray-400 hover:bg-[#222] hover:text-[#E8E8E8]"}`,
            children: [
              /* @__PURE__ */ jsx(item.icon, { className: `mr-3 h-5 w-5 ${isActive ? "text-accent" : "text-gray-500"}` }),
              item.name
            ]
          },
          item.name
        );
      }) }),
      /* @__PURE__ */ jsx("div", { className: "p-4 border-t border-[#222]", children: /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: signOut,
          className: "flex items-center w-full px-3 py-2 text-sm font-medium text-gray-400 rounded-md hover:bg-[#222] hover:text-red-400 transition-colors",
          children: [
            /* @__PURE__ */ jsx(LogOut, { className: "mr-3 h-5 w-5 text-gray-500" }),
            "Sign Out"
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsx("main", { className: "flex-1 flex flex-col min-w-0 overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto bg-[#0A0A0A] p-6 md:p-8", children: /* @__PURE__ */ jsx(Outlet, {}) }) })
  ] });
}
function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchLeads();
  }, []);
  const fetchLeads = async () => {
    try {
      setLoading(true);
      setLeads([]);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "contacted":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      case "qualified":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "proposal":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "converted":
        return "bg-accent/10 text-accent border-accent/20";
      case "lost":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };
  if (loading) {
    return /* @__PURE__ */ jsx("div", { className: "flex justify-center items-center h-64", children: /* @__PURE__ */ jsx(Loader2, { className: "h-8 w-8 animate-spin text-accent" }) });
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center mb-8", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-3xl font-display text-[#E8E8E8]", children: "Leads" }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-400 mt-1", children: "Manage prospective clients and inquiries." })
      ] }),
      /* @__PURE__ */ jsxs("button", { className: "flex items-center px-4 py-2 bg-accent text-[#0A0A0A] text-sm font-medium rounded-md hover:bg-accent-hover transition-colors", children: [
        /* @__PURE__ */ jsx(Plus, { className: "w-4 h-4 mr-2" }),
        "Add Lead"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "bg-[#111] border border-[#222] rounded-lg overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-left text-sm text-gray-300", children: [
      /* @__PURE__ */ jsx("thead", { className: "text-xs text-gray-400 uppercase bg-[#1a1a1a] border-b border-[#222]", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "px-6 py-4 font-medium", children: "Name" }),
        /* @__PURE__ */ jsx("th", { className: "px-6 py-4 font-medium", children: "Company" }),
        /* @__PURE__ */ jsx("th", { className: "px-6 py-4 font-medium", children: "Status" }),
        /* @__PURE__ */ jsx("th", { className: "px-6 py-4 font-medium", children: "Source" }),
        /* @__PURE__ */ jsx("th", { className: "px-6 py-4 font-medium", children: "Date" }),
        /* @__PURE__ */ jsx("th", { className: "px-6 py-4 font-medium text-right", children: "Action" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: leads.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: 6, className: "px-6 py-8 text-center text-gray-500", children: "No leads found. Waiting for new inquiries..." }) }) : leads.map((lead) => {
        var _a;
        return /* @__PURE__ */ jsxs("tr", { className: "border-b border-[#222] hover:bg-[#1a1a1a] transition-colors", children: [
          /* @__PURE__ */ jsxs("td", { className: "px-6 py-4", children: [
            /* @__PURE__ */ jsx("div", { className: "font-medium text-[#E8E8E8]", children: lead.name }),
            /* @__PURE__ */ jsx("div", { className: "text-xs text-gray-500", children: lead.email })
          ] }),
          /* @__PURE__ */ jsx("td", { className: "px-6 py-4", children: lead.company || "-" }),
          /* @__PURE__ */ jsx("td", { className: "px-6 py-4", children: /* @__PURE__ */ jsx("span", { className: `px-2.5 py-1 rounded-full text-xs border ${getStatusColor(lead.status)}`, children: lead.status }) }),
          /* @__PURE__ */ jsx("td", { className: "px-6 py-4 capitalize", children: ((_a = lead.source) == null ? void 0 : _a.replace("-", " ")) || "-" }),
          /* @__PURE__ */ jsx("td", { className: "px-6 py-4", children: new Date(lead.created_at).toLocaleDateString() }),
          /* @__PURE__ */ jsx("td", { className: "px-6 py-4 text-right", children: /* @__PURE__ */ jsxs(
            Link,
            {
              to: `/dashboard/leads/${lead.id}`,
              className: "inline-flex items-center text-accent hover:text-accent-hover",
              children: [
                "View ",
                /* @__PURE__ */ jsx(ArrowRight, { className: "ml-1 w-4 h-4" })
              ]
            }
          ) })
        ] }, lead.id);
      }) })
    ] }) }) })
  ] });
}
function LeadDetail() {
  var _a;
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [converting, setConverting] = useState(false);
  useEffect(() => {
    fetchLead();
  }, [id]);
  const fetchLead = async () => {
    try {
      setLoading(true);
      toast.error("Mocked mode: Lead not found.");
      navigate("/dashboard/leads");
    } catch (error) {
      toast.error(error.message);
      navigate("/dashboard/leads");
    } finally {
      setLoading(false);
    }
  };
  const handleStatusChange = async (newStatus) => {
    if (!lead) return;
    try {
      setLead({ ...lead, status: newStatus });
      toast.success("Status updated");
    } catch (error) {
      toast.error("Failed to update status: " + error.message);
    }
  };
  const convertToClient = async () => {
    if (!lead) return;
    const confirm = window.confirm("Are you sure you want to convert this lead to a client?");
    if (!confirm) return;
    try {
      setConverting(true);
      const slug = lead.company ? lead.company.toLowerCase().replace(/[^a-z0-9]+/g, "-") : lead.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      toast.success("Lead converted to client! (Mocked)");
      navigate(`/dashboard/clients/${slug}`);
    } catch (error) {
      toast.error("Failed to convert: " + error.message);
      setConverting(false);
    }
  };
  if (loading) {
    return /* @__PURE__ */ jsx("div", { className: "flex justify-center items-center h-64", children: /* @__PURE__ */ jsx(Loader2, { className: "h-8 w-8 animate-spin text-accent" }) });
  }
  if (!lead) return null;
  return /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxs(
      Link,
      {
        to: "/dashboard/leads",
        className: "inline-flex items-center text-sm text-gray-400 hover:text-[#E8E8E8] transition-colors mb-6",
        children: [
          /* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
          "Back to Leads"
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "bg-[#111] border border-[#222] rounded-lg p-6 mb-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-display text-[#E8E8E8] mb-2", children: lead.name }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4 text-sm text-gray-400", children: [
            lead.company && /* @__PURE__ */ jsxs("span", { className: "flex items-center", children: [
              /* @__PURE__ */ jsx(Building2, { className: "w-4 h-4 mr-1.5" }),
              lead.company
            ] }),
            lead.email && /* @__PURE__ */ jsxs("span", { className: "flex items-center", children: [
              /* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 mr-1.5" }),
              lead.email
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "flex items-center", children: [
              /* @__PURE__ */ jsx(Calendar, { className: "w-4 h-4 mr-1.5" }),
              new Date(lead.created_at).toLocaleDateString()
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxs(
            "select",
            {
              value: lead.status,
              onChange: (e) => handleStatusChange(e.target.value),
              className: "bg-[#0A0A0A] border border-[#333] text-[#E8E8E8] text-sm rounded-md py-2 px-3 focus:ring-accent focus:border-accent",
              children: [
                /* @__PURE__ */ jsx("option", { value: "new", children: "New" }),
                /* @__PURE__ */ jsx("option", { value: "contacted", children: "Contacted" }),
                /* @__PURE__ */ jsx("option", { value: "qualified", children: "Qualified" }),
                /* @__PURE__ */ jsx("option", { value: "proposal", children: "Proposal Sent" }),
                /* @__PURE__ */ jsx("option", { value: "converted", children: "Converted" }),
                /* @__PURE__ */ jsx("option", { value: "lost", children: "Lost" })
              ]
            }
          ),
          lead.status !== "converted" && /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: convertToClient,
              disabled: converting,
              className: "flex items-center px-4 py-2 bg-accent text-[#0A0A0A] text-sm font-medium rounded-md hover:bg-accent-hover transition-colors disabled:opacity-50",
              children: [
                converting ? /* @__PURE__ */ jsx(Loader2, { className: "w-4 h-4 mr-2 animate-spin" }) : /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 mr-2" }),
                "Convert to Client"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[#222]", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-sm font-medium text-gray-400 uppercase tracking-wider mb-4", children: "Lead Details" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("span", { className: "block text-xs text-gray-500 mb-1", children: "Source" }),
            /* @__PURE__ */ jsx("span", { className: "text-[#E8E8E8] capitalize", children: ((_a = lead.source) == null ? void 0 : _a.replace("-", " ")) || "Direct" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-sm font-medium text-gray-400 uppercase tracking-wider mb-4", children: "Notes" }),
          /* @__PURE__ */ jsx("div", { className: "bg-[#0A0A0A] rounded-md p-4 min-h-[120px] text-sm text-[#E8E8E8] border border-[#222]", children: lead.notes || /* @__PURE__ */ jsx("span", { className: "text-gray-500 italic", children: "No notes added yet." }) })
        ] })
      ] })
    ] })
  ] });
}
function DashboardOverview() {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { className: "text-3xl font-display mb-6 text-[#E8E8E8]", children: "Overview" }),
    /* @__PURE__ */ jsx("p", { className: "text-gray-400", children: "Dashboard statistics will go here." })
  ] });
}
function RootLayout() {
  return /* @__PURE__ */ jsxs(AuthProvider, { children: [
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(Analytics, {}),
    /* @__PURE__ */ jsx(Toaster, { position: "top-left", toastOptions: {
      style: { background: "#111", color: "#E8E8E8", border: "1px solid #333" }
    } })
  ] });
}
const routes = [
  {
    path: "/",
    element: /* @__PURE__ */ jsx(RootLayout, {}),
    children: [
      { index: true, element: /* @__PURE__ */ jsx(LandingPage, {}) },
      { path: "login", element: /* @__PURE__ */ jsx(Login, {}) },
      {
        path: "dashboard",
        element: /* @__PURE__ */ jsx(ProtectedRoute, {}),
        children: [
          {
            element: /* @__PURE__ */ jsx(DashboardLayout, {}),
            children: [
              { index: true, element: /* @__PURE__ */ jsx(DashboardOverview, {}) },
              { path: "leads", element: /* @__PURE__ */ jsx(Leads, {}) },
              { path: "leads/:id", element: /* @__PURE__ */ jsx(LeadDetail, {}) }
            ]
          }
        ]
      }
    ]
  }
];
Sentry.init({
  dsn: void 0,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration()
  ],
  tracesSampleRate: 1,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1
});
const createRoot = ViteReactSSG(
  { routes, base: "/" },
  ({ app, router, routes: routes2, isClient, initialState }) => {
  }
);
export {
  createRoot
};
