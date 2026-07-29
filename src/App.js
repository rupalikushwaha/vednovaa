import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { ensureGtagQueue } from "./utils/analytics";
import ProcessStep from "./pages/ProcessStep";
import DiagnosticCall from "./pages/DiagnosticCall";
import PlacementReadinessAssessment from "./pages/PlacementReadinessAssessment";
import PlacementReadinessReport from "./pages/PlacementReadinessReport";
import PlacementReadinessAcceleratorProgram from "./pages/PlacementReadinessAcceleratorProgram";
import TalentDevelopmentEngine from "./pages/TalentDevelopmentEngine";
import Hackathon from "./pages/Hackathon";
import ACySecSimulation from "./pages/ACySecSimulation";

const Home = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
const Products = lazy(() => import("./pages/Products"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));

const CBBhandari = lazy(() => import("./pages/CBBhandari"));
const OxfordCollege = lazy(() => import("./pages/OxfordCollege"));
const Upcoming = lazy(() => import("./pages/Upcoming"));
const OfferPortal = lazy(() => import("./pages/OfferPortal"));
const GA_ID = "G-6P8PD0YJD9";

export function configureGoogleAnalytics(pagePath) {
  if (typeof window === "undefined") return;

  const gtag = ensureGtagQueue();
  if (!gtag) return;

  if (!window.__vednovaaGaInitialized) {
    window.__vednovaaGaInitialized = true;
    gtag("js", new Date());
  }

  if (window.__vednovaaGaConfiguredPath !== pagePath) {
    window.__vednovaaGaConfiguredPath = pagePath;
    gtag("config", GA_ID, {
      page_path: pagePath,
      page_title: document.title,
    });
  }
}

export function loadGoogleAnalyticsScript() {
  if (typeof window === "undefined" || typeof document === "undefined" || window.__vednovaaGaLoaded) {
    return;
  }

  window.__vednovaaGaLoaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

if (typeof window !== "undefined") {
  ensureGtagQueue();
}

function GoogleAnalytics() {
  const location = useLocation();
  const pagePath = `${location.pathname}${location.search}`;

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    configureGoogleAnalytics(pagePath);
    loadGoogleAnalyticsScript();
    return undefined;
  }, [pagePath]);

  return null;
}

function App() {
  const AppContent = () => {
    const location = useLocation();
    const isOfferPortal = location.pathname === "/offer";
    const diagnosticAlignedProcessPaths = [
      "/process/pra",
      "/process/reports",
      "/process/prap",
      "/process/tde",
      "/process/hackathon",
      "/process/a-cysec-simulation",
    ];
    const usesDiagnosticCallRhythm = diagnosticAlignedProcessPaths.includes(location.pathname);

    return (
      <>
        <GoogleAnalytics />
        <ScrollToTop />
        <div className={isOfferPortal ? "min-h-screen" : `flex min-h-screen flex-col bg-white${usesDiagnosticCallRhythm ? " diagnostic-aligned-process" : ""}`}>
          {!isOfferPortal && <Navbar />}
          <main className={isOfferPortal ? "" : "grow"}>
            <Suspense fallback={<div className="min-h-screen bg-white" />}>
              <Routes>
                <Route path="/offer" element={<OfferPortal />} />
                <Route path="/process/diagnostic-call" element={<DiagnosticCall />} />
                <Route path="/process/pra" element={<PlacementReadinessAssessment />} />
                <Route path="/process/reports" element={<PlacementReadinessReport />} />
                <Route path="/process/prap" element={<PlacementReadinessAcceleratorProgram />} />
                <Route path="/process/tde" element={<TalentDevelopmentEngine />} />
                <Route path="/process/hackathon" element={<Hackathon />} />
                <Route path="/process/a-cysec-simulation" element={<ACySecSimulation />} />
                <Route path="/process/:slug" element={<ProcessStep />} />
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/products" element={<Products />} />
                <Route path="/casestudies" element={<CaseStudies />} />
                <Route path="/contactus" element={<ContactUs />} />
                <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/cb-bhandari" element={<CBBhandari />} />
                <Route path="/oxford-college" element={<OxfordCollege />} />
                <Route path="/upcoming" element={<Upcoming />} />
              </Routes>
            </Suspense>
          </main>
          {!isOfferPortal && <Footer />}
        </div>
      </>
    );
  };

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
