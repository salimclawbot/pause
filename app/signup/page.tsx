"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import toast from "react-hot-toast";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const planOptions = [
  { id: "free", label: "Free", price: "$0" },
  { id: "plus", label: "Plus", price: "$2.99/mo" },
  { id: "pro", label: "Pro", price: "$5.99/mo" },
];

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gtag?: (...args: any[]) => void;
  }
}

function SignupForm() {
  const searchParams = useSearchParams();
  const defaultPlan = searchParams.get("plan") || "free";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState(defaultPlan);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name || !email) {
      toast.error("Please fill in all fields.");
      return;
    }
    setLoading(true);

    // Store signup locally
    const signup = { name, email, plan, date: new Date().toISOString() };
    localStorage.setItem("pause_signup", JSON.stringify(signup));

    // Fire Google Ads conversion
    if (window.gtag) {
      window.gtag("event", "conversion", {
        send_to: "AW-18042185164/PAUSE",
      });
      window.gtag("event", "sign_up", {
        method: "email",
        plan,
      });
    }

    // Submit to FormSubmit
    try {
      await fetch("https://formsubmit.co/ajax/info@buildspark.com.au", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, plan, _subject: `New Pause Signup: ${plan}` }),
      });
    } catch {
      // Silent fail for form submission
    }

    toast.success("Welcome to Pause! You are all set.");
    setLoading(false);

    setTimeout(() => {
      window.location.href = "/welcome";
    }, 800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
          Your name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Alex"
          className="w-full px-4 py-3 rounded-xl border border-calm-200 bg-white text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-calm-400/40 focus:border-calm-400 transition"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
          Email address
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="alex@example.com"
          className="w-full px-4 py-3 rounded-xl border border-calm-200 bg-white text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-calm-400/40 focus:border-calm-400 transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Choose your plan
        </label>
        <div className="grid grid-cols-3 gap-3">
          {planOptions.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPlan(p.id)}
              className={`py-3 px-2 rounded-xl border text-center transition ${
                plan === p.id
                  ? "border-calm-500 bg-calm-50 ring-2 ring-calm-400/20"
                  : "border-calm-200 bg-white hover:bg-calm-50/50"
              }`}
            >
              <p className={`font-medium text-sm ${plan === p.id ? "text-calm-700" : "text-slate-700"}`}>
                {p.label}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{p.price}</p>
            </button>
          ))}
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-calm-600 text-white py-3 rounded-full font-medium hover:bg-calm-700 transition disabled:opacity-60 shadow-lg shadow-calm-600/20"
      >
        {loading ? "Setting things up..." : "Create My Account"}
      </button>
      <p className="text-xs text-slate-400 text-center">
        By signing up, you agree to our Terms of Service and Privacy Policy.
      </p>
    </form>
  );
}

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-warmwhite flex items-center justify-center px-4 py-12">
      <div className="absolute top-20 -left-32 w-96 h-96 bg-calm-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-lavender-200/30 rounded-full blur-3xl" />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-calm-400 to-lavender-400 flex items-center justify-center">
              <span className="text-white text-sm font-bold">P</span>
            </div>
            <span className="font-display text-xl text-calm-700">Pause</span>
          </Link>
          <h1 className="font-display text-3xl text-slate-900 mb-2">
            Start your journey
          </h1>
          <p className="text-slate-500">
            Create your account and take the first step toward a calmer screen life.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-calm-100 p-6 sm:p-8 shadow-sm">
          <Suspense fallback={<div className="h-80 flex items-center justify-center text-slate-400">Loading...</div>}>
            <SignupForm />
          </Suspense>
        </div>

        <p className="text-center text-sm text-slate-400 mt-6">
          Already have an account?{" "}
          <a href="#" className="text-calm-600 hover:text-calm-700 transition">
            Sign in
          </a>
        </p>
      </motion.div>
    </main>
  );
}
