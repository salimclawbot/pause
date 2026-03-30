"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function WelcomePage() {
  const [name, setName] = useState("");
  const [plan, setPlan] = useState("");

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("pause_signup") || "{}");
      if (data.name) setName(data.name);
      if (data.plan) setPlan(data.plan);
    } catch {
      // ignore
    }
  }, []);

  return (
    <main className="min-h-screen bg-warmwhite flex items-center justify-center px-4 py-12">
      <div className="absolute top-20 -left-32 w-96 h-96 bg-calm-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-lavender-200/30 rounded-full blur-3xl" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-lg text-center"
      >
        <motion.div variants={fadeUp} className="mb-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-calm-400 to-lavender-400 flex items-center justify-center mb-6 animate-breathe">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-slate-900 mb-3">
            Welcome{name ? `, ${name}` : ""}
          </h1>
          <p className="text-slate-500 text-lg">
            You are all signed up{plan ? ` on the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan` : ""}. We are getting things ready for you.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-calm-100 p-6 sm:p-8 shadow-sm mb-8">
          <h2 className="font-display text-xl text-slate-900 mb-4">What happens next</h2>
          <ul className="text-left space-y-4">
            <li className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-calm-100 flex items-center justify-center flex-shrink-0">
                <span className="text-calm-600 text-sm font-medium">1</span>
              </div>
              <div>
                <p className="font-medium text-slate-900 text-sm">Check your email</p>
                <p className="text-slate-400 text-sm">We sent you a confirmation with your download link.</p>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-calm-100 flex items-center justify-center flex-shrink-0">
                <span className="text-calm-600 text-sm font-medium">2</span>
              </div>
              <div>
                <p className="font-medium text-slate-900 text-sm">Download Pause</p>
                <p className="text-slate-400 text-sm">Available on iOS and Android. Takes about 30 seconds to set up.</p>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-calm-100 flex items-center justify-center flex-shrink-0">
                <span className="text-calm-600 text-sm font-medium">3</span>
              </div>
              <div>
                <p className="font-medium text-slate-900 text-sm">Take your first breath</p>
                <p className="text-slate-400 text-sm">Open any social app and experience your first Pause moment.</p>
              </div>
            </li>
          </ul>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Link
            href="/"
            className="text-calm-600 hover:text-calm-700 transition text-sm"
          >
            Back to home
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}
