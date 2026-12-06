import React, { useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Star,
  ShieldAlert,
  ShieldCheck,
  Info,
  ExternalLink,
  Siren,
  PlusCircle,
  Building2,
} from "lucide-react";

const ResultPage = ({ result, onNavigate }) => {
  const [activeMap, setActiveMap] = useState("location");

  if (!result) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <ShieldAlert className="w-16 h-16 text-slate-400 dark:text-slate-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          No Data Found
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Please fill out the safety check form first.
        </p>
        <button
          onClick={() => onNavigate("rating")}
          className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition-all shadow-lg shadow-indigo-500/20"
        >
          Go to Safety Check
        </button>
      </div>
    );
  }

  const starRating = Math.max(1, Math.round(result.final_score / 20));

  const getLevelStyles = (level) => {
    switch (level?.toUpperCase()) {
      case "VERY_SAFE":
      case "SAFE":
        return {
          color: "text-emerald-600 dark:text-emerald-400",
          bg: "bg-emerald-50 dark:bg-emerald-950/30",
          border: "border-emerald-200 dark:border-emerald-800",
          icon: ShieldCheck,
        };
      case "MODERATE":
        return {
          color: "text-amber-500 dark:text-amber-400",
          bg: "bg-amber-50 dark:bg-amber-950/30",
          border: "border-amber-200 dark:border-amber-800",
          icon: Info,
        };
      case "RISKY":
      case "DANGEROUS":
        return {
          color: "text-red-600 dark:text-red-400",
          bg: "bg-red-50 dark:bg-red-950/30",
          border: "border-red-200 dark:border-red-800",
          icon: ShieldAlert,
        };
      default:
        return {
          color: "text-slate-600 dark:text-slate-400",
          bg: "bg-slate-50 dark:bg-slate-800/50",
          border: "border-slate-200 dark:border-slate-700",
          icon: Info,
        };
    }
  };

  const styles = getLevelStyles(result.safety_level);
  const StatusIcon = styles.icon;

  const buildEmbedUrl = (mode) => {
    const base = "https://maps.google.com/maps";
    if (mode === "location") {
      const q = encodeURIComponent(result.location);
      return `${base}?q=${q}&z=15&output=embed`;
    }
    if (mode === "police") {
      const q = encodeURIComponent(`police station near ${result.location}`);
      const addr = encodeURIComponent(result.location);
      return `${base}?q=${q}&iwloc=addr&near=${addr}&z=14&output=embed`;
    }
    if (mode === "hospital") {
      const q = encodeURIComponent(`hospital near ${result.location}`);
      const addr = encodeURIComponent(result.location);
      return `${base}?q=${q}&iwloc=addr&near=${addr}&z=14&output=embed`;
    }
  };

  const openFullMaps = (mode) => {
    const buildQuery = () => {
      if (mode === "location") return result.location;
      if (mode === "police") return `police station near ${result.location}`;
      return `hospital near ${result.location}`;
    };
    const q = encodeURIComponent(buildQuery());
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${q}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const mapTabs = [
    {
      id: "location",
      label: "Current Location",
      icon: MapPin,
      activeClass: "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20",
      inactiveClass:
        "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700",
    },
    {
      id: "police",
      label: "Police Stations",
      icon: ShieldCheck,
      activeClass: "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20",
      inactiveClass:
        "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700",
    },
    {
      id: "hospital",
      label: "Hospitals",
      icon: PlusCircle,
      activeClass: "bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md shadow-rose-500/20",
      inactiveClass:
        "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <button
        onClick={() => onNavigate("rating")}
        className="flex items-center text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium mb-8"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Check Another Location
      </button>

      {/* Main Result Card */}
      <div
        className={`bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl dark:shadow-slate-900/50 border-t-8 ${styles.border} overflow-hidden mb-8 animate-scale-in`}
      >
        <div
          className={`p-8 ${styles.bg} border-b border-slate-100 dark:border-slate-700 text-center`}
        >
          <StatusIcon className={`w-16 h-16 mx-auto mb-4 ${styles.color}`} />
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            {result.safety_level.replace("_", " ")}
          </h1>
          <div className="flex items-center justify-center text-slate-600 dark:text-slate-400 font-medium mt-4">
            <MapPin className="w-5 h-5 mr-1" />
            {result.location}
          </div>

          <div className="mt-8">
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              Overall Safety Rating
            </p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-10 h-10 transition-all duration-300 ${
                    star <= starRating
                      ? "fill-amber-400 text-amber-400 drop-shadow-sm"
                      : "text-slate-300 dark:text-slate-600 fill-slate-100 dark:fill-slate-700"
                  }`}
                  style={{ animationDelay: `${star * 100}ms` }}
                />
              ))}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Score: {result.final_score} / 100
            </p>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">
              AI Travel Advisory
            </h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{result.advice}</p>
          </div>

          {result.reasons && result.reasons.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">
                Key Risk Factors
              </h3>
              <ul className="space-y-3">
                {result.reasons.map((reason, index) => (
                  <li key={index} className="flex items-start text-slate-700 dark:text-slate-300">
                    <span className="h-6 w-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 text-sm font-bold mr-3 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* ── Interactive Map Card ── */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-700 overflow-hidden mb-8">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
            <Building2 className="w-6 h-6 text-slate-500 dark:text-slate-400" />
            Location &amp; Nearby Services
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your address is pinned on all tabs. Switch to find nearby police
            stations or hospitals.{" "}
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {result.location.split(",")[0]}
            </span>
            .
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-3 px-6 pt-5 flex-wrap">
          {mapTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeMap === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveMap(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  isActive ? tab.activeClass : tab.inactiveClass
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Map iframe */}
        <div className="px-6 py-5">
          <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-inner bg-slate-100 dark:bg-slate-800">
            <iframe
              key={activeMap}
              title={mapTabs.find((t) => t.id === activeMap)?.label}
              src={buildEmbedUrl(activeMap)}
              width="100%"
              height="420"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Open in full Google Maps */}
          <div className="flex justify-end mt-3">
            <button
              onClick={() => openFullMaps(activeMap)}
              className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              Open in Google Maps
            </button>
          </div>
        </div>
      </div>

      {/* Emergency Action Card */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-blue-100 dark:border-blue-900/30 p-8 flex flex-col lg:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-50 dark:bg-blue-900/20 rounded-full blur-2xl opacity-60"></div>

        <div className="relative z-10 flex-1 text-center lg:text-left">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center lg:justify-start gap-2 mb-2">
            <Siren className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Local Emergency Assistance
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Instantly locate the nearest police stations and hospitals to{" "}
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {result.location.split(",")[0]}
            </span>{" "}
            using Google Maps.
          </p>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full lg:w-auto mt-4 lg:mt-0 flex-shrink-0">
          <button
            onClick={() => openFullMaps("police")}
            className="flex-1 sm:flex-none px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            Police
            <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
          </button>

          <button
            onClick={() => openFullMaps("hospital")}
            className="flex-1 sm:flex-none px-6 py-4 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white rounded-xl font-bold shadow-lg shadow-rose-500/20 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-5 h-5" />
            Hospital
            <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
