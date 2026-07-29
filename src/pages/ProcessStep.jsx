import React from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { processSteps } from "../data/processSteps";

const productionOrigin = "https://www.vednovaa.com";
const socialImage = "https://res.cloudinary.com/dmjunqp6p/image/upload/f_auto,q_80,w_300/v1780596718/VEDNOVAA_-_1-removebg-preview_tszg2f.png";

export default function ProcessStep() {
  const { slug } = useParams();
  const step = processSteps.find((item) => item.slug === slug || item.legacySlugs?.includes(slug));

  if (!step) {
    return <Navigate to="/" replace />;
  }

  const heading = step.subtitle || step.title;
  const title = `${heading} | Vednovaa`;
  const canonical = `${productionOrigin}/process/${step.slug}`;
  const Icon = step.icon;
  const usesNativeViewTransition = typeof document !== "undefined" && Boolean(document.startViewTransition);

  return (
    <motion.section
      className="min-h-screen bg-white pt-20"
      initial={usesNativeViewTransition ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={step.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={step.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="Vednovaa" />
        <meta property="og:image" content={socialImage} />
      </Helmet>

      <motion.div
        className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20"
        initial={usesNativeViewTransition ? false : { opacity: 0, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      >
          <motion.div initial={usesNativeViewTransition ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.32, delay: 0.16 }}>
          <Link to="/" className="text-sm font-semibold text-[#004aad] transition hover:text-[#003b8a]">
          ← Back to home
          </Link>
        </motion.div>

        <motion.div
          className="mt-8 rounded-3xl bg-blue-50 p-7 sm:p-12"
          initial={usesNativeViewTransition ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.18, ease: "easeOut" }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#004aad]/10 text-[#004aad]">
            <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <p className="mt-7 text-sm font-bold tracking-[0.2em] text-[#004aad]">PROCESS {step.number}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">{heading}</h1>
          {step.subtitle && <p className="mt-3 text-lg font-medium text-slate-600">{step.title}</p>}
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-700">{step.description}</p>
          <Link to="/contactus" className="mt-9 inline-flex rounded-full bg-[#004aad] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#003b8a]">
            Discuss this with Vednovaa
          </Link>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
