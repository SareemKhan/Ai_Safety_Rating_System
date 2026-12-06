import React from "react";
import {
  Shield,
  ChevronRight,
  ArrowRight,
  Info,
  BarChart3,
  Users,
  Zap,
  Globe,
  Lock,
} from "lucide-react";

import FeatureCard from "../components/FeatureCard";

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Animated mesh gradient background */}
        <div className="absolute inset-0 mesh-gradient dark:mesh-gradient-dark" />

        {/* Floating decorative orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-400/20 dark:bg-indigo-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-400/15 dark:bg-violet-500/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-40 right-1/4 w-48 h-48 bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-2xl animate-float" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle, #6366f1 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-100/80 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold mb-8 backdrop-blur-sm border border-indigo-200/50 dark:border-indigo-700/30 opacity-0 animate-fade-in-up">
              <Shield className="w-4 h-4" />
              Powered by Historical Crime Analysis
              <Zap className="w-3.5 h-3.5 text-amber-500" />
            </div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 leading-[1.1] tracking-tight opacity-0 animate-fade-in-up-delay-1">
              Know How Safe Your <br />
              <span className="gradient-text-hero relative">
                Destination Is
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="8"
                  viewBox="0 0 200 8"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M1 5.5C32 2 68 1 100 3.5C132 6 168 5 199 2.5"
                    stroke="url(#underlineGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="underlineGrad"
                      x1="0"
                      y1="0"
                      x2="200"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#818cf8" />
                      <stop offset="50%" stopColor="#a78bfa" />
                      <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <br />
              Before You Travel
            </h1>

            {/* Subtext */}
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up-delay-2">
              Make informed travel decisions with personalized safety ratings
              based on comprehensive crime data analysis and your group's unique
              profile.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up-delay-3">
              <button
                onClick={() => onNavigate("rating")}
                className="group px-8 py-4 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:via-violet-700 hover:to-purple-700 transition-all duration-300 font-bold text-lg shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                Check Safety Rating
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <button
                onClick={() => onNavigate("how-it-works")}
                className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-200 font-semibold text-lg border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Info className="w-5 h-5" />
                How It Works
              </button>
            </div>

            {/* Trust indicators */}
            <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-0 animate-fade-in-up-delay-3">
              {[
                { icon: Globe, text: "28 States Covered" },
                { icon: BarChart3, text: "640+ Districts" },
                { icon: Lock, text: "Secure & Private" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-slate-500 dark:text-slate-500"
                >
                  <item.icon className="w-4 h-4 text-indigo-500" />
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 dark:bg-slate-950">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Why <span className="gradient-text">SafeTravel</span>?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Advanced analytics meets personalized safety intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="Data-Driven Insights"
            description="Comprehensive analysis of historical crime patterns and safety trends across regions"
            gradient="from-blue-500 to-cyan-500"
            delay={0}
          />
          <FeatureCard
            icon={<Users className="w-8 h-8" />}
            title="Personalized Analysis"
            description="Safety ratings tailored to your group size, composition, and travel time"
            gradient="from-indigo-500 to-violet-500"
            delay={150}
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8" />}
            title="Actionable Advice"
            description="Clear, practical recommendations to help you travel safely and confidently"
            gradient="from-violet-500 to-purple-500"
            delay={300}
          />
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700" />
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />
        </div>
        {/* Floating decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
            Ready to Check Your Destination?
          </h2>
          <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
            Get your personalized safety rating in seconds
          </p>
          <button
            onClick={() => onNavigate("rating")}
            className="px-8 py-4 bg-white text-indigo-600 rounded-xl hover:bg-indigo-50 transition-all duration-200 font-bold text-lg shadow-xl inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-2xl"
          >
            Get Started Now
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
