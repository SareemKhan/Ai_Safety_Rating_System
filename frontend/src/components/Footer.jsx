import React from "react";
import { Shield } from "lucide-react";

const Footer = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 mt-20 border-t border-slate-800 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div className="md:col-span-1">
          <div
            className="flex items-center gap-2 mb-4 cursor-pointer group"
            onClick={() => onNavigate("landing")}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              SafeTravel
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Data-driven travel safety insights. Empowering you to make informed,
            secure decisions across India.
          </p>
        </div>

        {/* Platform Links */}
        <div>
          <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">
            Platform
          </h4>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate("rating")}
              className="block text-sm text-slate-400 hover:text-indigo-400 transition-colors text-left w-full"
            >
              Check Safety
            </button>
            <button
              onClick={() => onNavigate("insights")}
              className="block text-sm text-slate-400 hover:text-indigo-400 transition-colors text-left w-full"
            >
              Crime Insights
            </button>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">
            Company
          </h4>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate("about")}
              className="block text-sm text-slate-400 hover:text-indigo-400 transition-colors text-left w-full"
            >
              About Us
            </button>
            <button
              onClick={() => onNavigate("how-it-works")}
              className="block text-sm text-slate-400 hover:text-indigo-400 transition-colors text-left w-full"
            >
              How It Works
            </button>
            <button
              onClick={() => onNavigate("feedback")}
              className="block text-sm text-slate-400 hover:text-indigo-400 transition-colors text-left w-full"
            >
              Feedback
            </button>
          </div>
        </div>

        {/* Legal Links */}
        <div>
          <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">
            Legal
          </h4>
          <div className="space-y-3">
            <p className="text-sm text-slate-400 cursor-pointer hover:text-white transition-colors">
              Privacy Policy
            </p>
            <p className="text-sm text-slate-400 cursor-pointer hover:text-white transition-colors">
              Terms of Service
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 dark:border-slate-800/50 py-6 text-center text-sm text-slate-500">
        <span className="gradient-text font-medium">© 2026 SafeTravel.</span>{" "}
        All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
