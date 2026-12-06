import React, { useState, useEffect } from "react";
import {
  AlertCircle,
  Shield,
  TrendingUp,
  BarChart3,
  Info,
  Loader2,
} from "lucide-react";

import ChartCard from "../components/ChartCard";

const CrimeInsightsPage = ({ onNavigate, userToken }) => {
  const [crimeData, setCrimeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/insights", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userToken}`,
          },
        });
        if (!response.ok) throw new Error("Failed to fetch insights data");

        const data = await response.json();
        setCrimeData(data);
      } catch (err) {
        console.error(err);
        setError(
          "Could not load historical crime trends. Please ensure the server is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12 animate-fade-in-up">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Historical Crime Insights
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Year-over-year national crime patterns based on official historical
          data from 2001 to 2013.
          <p className="text-lg font-bold text-slate-600 dark:text-white mb-4"><b>{localStorage.getItem("userDistrict")}</b></p>
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin mb-4" />
          <p className="text-slate-600 dark:text-slate-400 font-medium">
            Analyzing historical data...
          </p>
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 p-6 rounded-xl text-center max-w-2xl mx-auto">
          <AlertCircle className="w-8 h-8 mx-auto mb-2" />
          <p className="font-semibold">{error}</p>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <ChartCard
              title="Violent Crime Trend"
              data={crimeData.violent}
              color="#ef4444"
              icon={<AlertCircle className="w-6 h-6" />}
            />

            <ChartCard
              title="Sexual Crime Trend"
              data={crimeData.sexual}
              color="#f97316"
              icon={<Shield className="w-6 h-6" />}
            />

            <ChartCard
              title="Property Crime Trend"
              data={crimeData.property}
              color="#eab308"
              icon={<TrendingUp className="w-6 h-6" />}
            />

            <ChartCard
              title="Fraud / White-Collar Trend"
              data={crimeData.fraud}
              color="#8b5cf6"
              icon={<BarChart3 className="w-6 h-6" />}
            />
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/50 rounded-xl p-6 flex items-start gap-4">
            <Info className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                About These Insights
              </h3>
              <p className="text-blue-800 dark:text-blue-400 leading-relaxed">
                These charts display national aggregate trends across four major
                crime categories. Our machine learning models use this
                foundational dataset—combined with local district clustering—to
                generate the contextual safety scores and real-time AI travel
                advisories provided on our platform.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CrimeInsightsPage;
