"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

// ── Animation variants ──────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const slideLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

// ── Navbar ──────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-warmwhite/80 backdrop-blur-md border-b border-calm-200/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-calm-400 to-lavender-400 flex items-center justify-center">
            <span className="text-white text-sm font-bold">P</span>
          </div>
          <span className="font-display text-xl text-calm-700">Pause</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <a href="#features" className="hover:text-calm-600 transition">Features</a>
          <a href="#how-it-works" className="hover:text-calm-600 transition">How It Works</a>
          <a href="#pricing" className="hover:text-calm-600 transition">Pricing</a>
          <a href="#faq" className="hover:text-calm-600 transition">FAQ</a>
          <Link
            href="/signup"
            className="bg-calm-600 text-white px-5 py-2 rounded-full hover:bg-calm-700 transition"
          >
            Get Started
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-warmwhite border-t border-calm-200/30 px-4 py-4 flex flex-col gap-4 text-sm">
          <a href="#features" onClick={() => setOpen(false)} className="text-slate-600">Features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)} className="text-slate-600">How It Works</a>
          <a href="#pricing" onClick={() => setOpen(false)} className="text-slate-600">Pricing</a>
          <a href="#faq" onClick={() => setOpen(false)} className="text-slate-600">FAQ</a>
          <Link href="/signup" className="bg-calm-600 text-white text-center px-5 py-2 rounded-full">
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      <div className="absolute top-20 -left-32 w-96 h-96 bg-calm-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-lavender-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div variants={stagger} initial="hidden" animate="visible">
          <motion.p variants={fadeUp} className="text-calm-600 font-medium text-sm tracking-wide uppercase mb-4">
            The Doomscroll Disruptor
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-900 leading-tight mb-6"
          >
            Take a breath.
            <br />
            <span className="text-calm-600">Break the scroll.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-slate-600 text-lg sm:text-xl max-w-lg mb-8 leading-relaxed">
            Pause gently interrupts mindless scrolling with breathing exercises, intention prompts, and
            smart interventions. So you can use your phone on your terms.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <Link
              href="/signup"
              className="bg-calm-600 text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-calm-700 transition shadow-lg shadow-calm-600/20"
            >
              Start for Free
            </Link>
            <a
              href="#how-it-works"
              className="border border-calm-300 text-calm-700 px-8 py-3 rounded-full text-lg font-medium hover:bg-calm-50 transition"
            >
              See How It Works
            </a>
          </motion.div>
          <motion.p variants={fadeUp} className="mt-6 text-sm text-slate-400">
            Free forever. No credit card needed.
          </motion.p>
        </motion.div>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          animate="visible"
          className="relative flex justify-center"
        >
          <div className="relative w-[260px] h-[520px] bg-white rounded-[40px] shadow-2xl shadow-calm-300/30 border border-calm-100 p-3 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-white rounded-b-2xl z-10" />
            <div className="w-full h-full rounded-[32px] overflow-hidden bg-gradient-to-b from-calm-50 to-lavender-50 flex flex-col items-center justify-center p-6">
              <div className="relative mb-8">
                <div className="w-32 h-32 rounded-full bg-calm-400/20 animate-breathe" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-calm-400 to-lavender-400 flex items-center justify-center">
                    <span className="text-white font-display text-lg">Breathe</span>
                  </div>
                </div>
              </div>
              <p className="text-calm-700 font-medium text-center text-sm mb-2">Before opening Instagram</p>
              <p className="text-slate-400 text-xs text-center">Take a moment to pause</p>
              <div className="mt-6 w-full space-y-2">
                <div className="bg-white/60 rounded-xl px-4 py-2 text-xs text-slate-500 text-center">
                  Quick Message
                </div>
                <div className="bg-white/60 rounded-xl px-4 py-2 text-xs text-slate-500 text-center">
                  Work Research
                </div>
                <div className="bg-calm-100/60 rounded-xl px-4 py-2 text-xs text-calm-600 text-center font-medium">
                  Just Bored
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -left-4 top-24 bg-white rounded-2xl shadow-lg p-3 animate-float">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-sm">
                +
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700">Intentional</p>
                <p className="text-xs text-slate-400">12 pick-ups today</p>
              </div>
            </div>
          </div>
          <div className="absolute -right-4 bottom-32 bg-white rounded-2xl shadow-lg p-3 animate-float" style={{ animationDelay: "1s" }}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-lavender-100 flex items-center justify-center text-lavender-500 text-sm">
                ~
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700">Screen time</p>
                <p className="text-xs text-slate-400">Down 40%</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Social Proof Bar ─────────────────────────────────────────────────────

function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-12 bg-calm-50/50 border-y border-calm-100/50">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 text-center"
      >
        <motion.div variants={fadeUp}>
          <p className="text-2xl font-display text-calm-700">38,000+</p>
          <p className="text-sm text-slate-500 mt-1">Downloads</p>
        </motion.div>
        <motion.div variants={fadeUp}>
          <p className="text-2xl font-display text-calm-700">4.8 / 5</p>
          <p className="text-sm text-slate-500 mt-1">App Store Rating</p>
        </motion.div>
        <motion.div variants={fadeUp}>
          <p className="text-2xl font-display text-calm-700">2.1 hrs</p>
          <p className="text-sm text-slate-500 mt-1">Avg. Daily Screen Time Saved</p>
        </motion.div>
        <motion.div variants={fadeUp}>
          <p className="text-2xl font-display text-calm-700">94%</p>
          <p className="text-sm text-slate-500 mt-1">Say They Feel Calmer</p>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── Features ─────────────────────────────────────────────────────────────

const features = [
  {
    title: "Deep Breath Gateway",
    desc: "A calming 10-second breathing animation plays before any social media app opens. It creates a gentle pause between impulse and action.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l2 2" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80",
  },
  {
    title: "Intention Prompt",
    desc: "Before you dive in, Pause asks what you came for. Work? A quick message? If it is boredom, it suggests something better.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&q=80",
  },
  {
    title: "Smart Lock",
    desc: "Our AI detects rage-scrolling and infinite scroll patterns, then gently locks your screen with a calming reminder to step away.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 018 0v4" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80",
  },
  {
    title: "Daily Recap",
    desc: "See a clear breakdown of your mindless versus intentional pick-ups. Celebrate progress and notice patterns without judgment.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 3v18h18" />
        <path d="M7 16l4-4 4 4 5-5" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1501139083538-0139583c060f?w=600&q=80",
  },
  {
    title: "Screen Time Integration",
    desc: "Pause works directly with your phone's Screen Time APIs for real-time usage interventions. No extra setup required.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="3" />
        <path d="M12 18h.01" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=600&q=80",
  },
];

function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="features" ref={ref} className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-calm-600 font-medium text-sm uppercase tracking-wide mb-3">
            Features
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-4xl text-slate-900 mb-4">
            Tools that help you be present
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-500 max-w-2xl mx-auto text-lg">
            Pause gives you gentle guardrails so you can use technology with intention, not on autopilot.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group bg-white rounded-2xl border border-calm-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={f.image}
                  alt={f.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
              </div>
              <div className="p-6">
                <div className="w-11 h-11 rounded-xl bg-calm-100 text-calm-600 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-display text-lg text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ─────────────────────────────────────────────────────────

const steps = [
  {
    num: "01",
    title: "You reach for an app",
    desc: "That familiar impulse kicks in. Your thumb opens Instagram, TikTok, or Twitter without thinking.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
  },
  {
    num: "02",
    title: "Pause steps in gently",
    desc: "A calming breathing animation appears. Ten seconds to reconnect with yourself before the app loads.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
  },
  {
    num: "03",
    title: "Set your intention",
    desc: "Tell Pause why you are here. If it is boredom, you will see suggestions like going for a walk, reading, or calling a friend.",
    image: "https://images.unsplash.com/photo-1528319725582-ddc096101511?w=600&q=80",
  },
  {
    num: "04",
    title: "Browse with awareness",
    desc: "Use your apps freely. Pause quietly watches for doomscroll patterns and nudges you if things get mindless.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
];

function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="how-it-works" ref={ref} className="py-20 sm:py-28 bg-calm-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-calm-600 font-medium text-sm uppercase tracking-wide mb-3">
            How It Works
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-4xl text-slate-900 mb-4">
            Four steps to a calmer relationship with your phone
          </motion.h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <motion.div
              key={s.num}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 shadow-sm">
                <Image src={s.image} alt={s.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-calm-700/60 to-transparent" />
                <span className="absolute bottom-3 left-3 text-white/80 font-display text-3xl">{s.num}</span>
              </div>
              <h3 className="font-display text-lg text-slate-900 mb-2">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ─────────────────────────────────────────────────────────

const testimonials = [
  {
    name: "Sarah K.",
    role: "College Student",
    text: "I used to lose three hours a night on TikTok. With Pause, I actually read before bed now. The breathing gateway is surprisingly effective.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    name: "Marcus T.",
    role: "Software Engineer",
    text: "The intention prompt changed everything. Just being asked why I am opening an app makes me realize I do not actually need to most of the time.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    name: "Priya D.",
    role: "New Mom",
    text: "Smart Lock saved me from late-night rage-scrolling the news. It gently reminds me to put the phone down and actually sleep. I feel so much better.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
];

function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-calm-600 font-medium text-sm uppercase tracking-wide mb-3">
            Testimonials
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-4xl text-slate-900 mb-4">
            People are feeling calmer already
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-calm-100 p-6 shadow-sm"
            >
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden relative">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ──────────────────────────────────────────────────────────────

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "Start building better habits",
    cta: "Get Started",
    popular: false,
    features: [
      "Deep Breath Gateway",
      "Intention Prompt (3 apps)",
      "Basic Daily Recap",
      "5 Smart Lock nudges per day",
      "Weekly summary email",
    ],
  },
  {
    name: "Plus",
    price: "$2.99",
    period: "/month",
    desc: "For those ready to take control",
    cta: "Start Free Trial",
    popular: true,
    features: [
      "Everything in Free",
      "Unlimited app coverage",
      "Full Daily Recap with trends",
      "Smart Lock with AI patterns",
      "Custom breathing exercises",
      "Screen Time API integration",
      "Boredom alternative suggestions",
    ],
  },
  {
    name: "Pro",
    price: "$5.99",
    period: "/month",
    desc: "Complete digital wellness toolkit",
    cta: "Start Free Trial",
    popular: false,
    features: [
      "Everything in Plus",
      "Family sharing (up to 5)",
      "Advanced analytics dashboard",
      "Scheduled focus sessions",
      "App-specific intention rules",
      "Priority support",
      "Early access to new features",
      "Export your data anytime",
    ],
  },
];

function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="pricing" ref={ref} className="py-20 sm:py-28 bg-calm-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-calm-600 font-medium text-sm uppercase tracking-wide mb-3">
            Pricing
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-4xl text-slate-900 mb-4">
            Simple, honest pricing
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-500 max-w-xl mx-auto">
            Start free, upgrade when you are ready. Every plan includes a 14-day free trial of premium features.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((p) => (
            <motion.div
              key={p.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className={`relative bg-white rounded-2xl border p-6 shadow-sm transition-shadow hover:shadow-md ${
                p.popular ? "border-calm-400 ring-2 ring-calm-400/20" : "border-calm-100"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-calm-600 text-white text-xs px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-xl text-slate-900 mb-1">{p.name}</h3>
              <p className="text-slate-400 text-sm mb-4">{p.desc}</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-display text-slate-900">{p.price}</span>
                <span className="text-slate-400 text-sm">{p.period}</span>
              </div>
              <Link
                href={`/signup?plan=${p.name.toLowerCase()}`}
                className={`block text-center py-3 rounded-full font-medium transition mb-6 ${
                  p.popular
                    ? "bg-calm-600 text-white hover:bg-calm-700"
                    : "border border-calm-300 text-calm-700 hover:bg-calm-50"
                }`}
              >
                {p.cta}
              </Link>
              <ul className="space-y-3">
                {p.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm text-slate-600">
                    <svg className="w-4 h-4 text-calm-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FAQ ───────────────────────────────────────────────────────────────────

const faqs = [
  {
    q: "How does Pause actually reduce my screen time?",
    a: "Pause works by creating small moments of awareness between your impulse to scroll and the actual scrolling. The 10-second breathing gateway and intention prompt give your brain enough time to make a conscious choice. Most people find that simply being asked why they are opening an app is enough to break the autopilot cycle.",
  },
  {
    q: "Will it slow down my phone or drain my battery?",
    a: "Not at all. Pause is designed to be incredibly lightweight. It uses native Screen Time APIs instead of running background processes, so the impact on battery life is minimal. Most users report no noticeable difference in performance.",
  },
  {
    q: "What if I actually need to use the app quickly?",
    a: "Pause learns your patterns. If you consistently open an app for work or quick messages, it adapts. You can also set specific apps as priority, which shortens the breathing gateway to just 3 seconds. The goal is not to block you, it is to help you pause when you are on autopilot.",
  },
  {
    q: "How does Smart Lock know I am doomscrolling?",
    a: "Smart Lock uses gentle AI pattern detection. It looks at things like scroll speed, session length, and time of day. If you have been scrolling fast through content for an extended period without stopping, it recognizes the pattern and offers a friendly nudge. You always have the option to continue.",
  },
  {
    q: "Is my data private?",
    a: "Absolutely. Your usage data stays on your device by default. We never sell your data or share it with third parties. If you opt into cloud sync for the Daily Recap feature, everything is encrypted end-to-end. You can export or delete your data at any time.",
  },
  {
    q: "Does Pause work with all apps?",
    a: "Pause works with all major social media and content apps including Instagram, TikTok, Twitter/X, Reddit, YouTube, Facebook, and Snapchat. On the Plus and Pro plans, you can add any app you want. We are continuously adding new integrations.",
  },
  {
    q: "Can I use Pause for my kids?",
    a: "Yes. The Pro plan includes family sharing for up to 5 people. You can set customized rules and gentler interventions for younger users. Many parents love using Pause alongside Screen Time parental controls for a more mindful approach.",
  },
];

function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <section id="faq" ref={ref} className="py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <motion.p variants={fadeUp} className="text-calm-600 font-medium text-sm uppercase tracking-wide mb-3">
            FAQ
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-4xl text-slate-900">
            Questions? We have answers.
          </motion.h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl border border-calm-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-slate-900 text-sm sm:text-base pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-calm-500 flex-shrink-0 transition-transform ${openIdx === i ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIdx === i && (
                <div className="px-5 pb-5">
                  <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ──────────────────────────────────────────────────────────────────

function CTA() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-calm-600 to-calm-700 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-lavender-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-calm-400/20 rounded-full blur-3xl" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center"
      >
        <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-4xl text-white mb-4">
          Ready to break the scroll?
        </motion.h2>
        <motion.p variants={fadeUp} className="text-calm-100 text-lg mb-8 max-w-xl mx-auto">
          Join thousands of people who are building a calmer, more intentional relationship with their phones. Start free today.
        </motion.p>
        <motion.div variants={fadeUp}>
          <Link
            href="/signup"
            className="inline-block bg-white text-calm-700 px-8 py-3 rounded-full text-lg font-medium hover:bg-calm-50 transition shadow-lg"
          >
            Get Started for Free
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-12 border-t border-calm-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-calm-400 to-lavender-400 flex items-center justify-center">
                <span className="text-white text-xs font-bold">P</span>
              </div>
              <span className="font-display text-lg text-calm-700">Pause</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Break the scroll. Breathe. Be present. Your phone, your rules.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-slate-900 text-sm mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#features" className="hover:text-calm-600 transition">Features</a></li>
              <li><a href="#pricing" className="hover:text-calm-600 transition">Pricing</a></li>
              <li><a href="#how-it-works" className="hover:text-calm-600 transition">How It Works</a></li>
              <li><a href="#faq" className="hover:text-calm-600 transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-slate-900 text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-calm-600 transition">About</a></li>
              <li><a href="#" className="hover:text-calm-600 transition">Blog</a></li>
              <li><a href="#" className="hover:text-calm-600 transition">Careers</a></li>
              <li><a href="#" className="hover:text-calm-600 transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-slate-900 text-sm mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-calm-600 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-calm-600 transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-calm-600 transition">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-calm-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">&copy; 2026 Pause. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-400 hover:text-calm-600 transition" aria-label="Twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-calm-600 transition" aria-label="Instagram">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="min-h-screen bg-warmwhite">
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
