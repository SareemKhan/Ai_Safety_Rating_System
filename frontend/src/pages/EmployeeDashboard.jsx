import React, { useState, useEffect } from "react";
import { Building, MapPin, Calendar, FileText, Upload, ShieldAlert, Loader2, CheckCircle, Clock } from "lucide-react";

const EmployeeDashboard = ({ userToken, userRole, onNavigate }) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ station_name: "", district: "", state: "", visit_date: "", violent_crimes: 0, property_crimes: 0, sexual_crimes: 0, fraud_crimes: 0, notes: "" });

  useEffect(() => { if (!userToken || (userRole !== "employee" && userRole !== "admin")) onNavigate("auth"); }, [userToken, userRole, onNavigate]);

  const fetchReports = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/employee/reports", { headers: { Authorization: `Bearer ${userToken}` } });
      if (response.ok) { const data = await response.json(); setReports(data); } else { throw new Error("Failed to load history."); }
    } catch (err) { console.error(err); setError("Could not load your previous reports."); } finally { setLoading(false); }
  };

  useEffect(() => { if (userToken) fetchReports(); }, [userToken]);

  const handleSubmit = async (e) => {
    e.preventDefault(); setSubmitting(true); setSuccessMsg(""); setError(null);
    try {
      const response = await fetch("http://localhost:5000/api/employee/reports", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${userToken}` }, body: JSON.stringify(formData) });
      if (!response.ok) throw new Error("Failed to submit report. Please try again.");
      setSuccessMsg("Station data uploaded successfully!");
      setFormData({ station_name: "", district: "", state: "", visit_date: "", violent_crimes: 0, property_crimes: 0, sexual_crimes: 0, fraud_crimes: 0, notes: "" });
      fetchReports();
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err) { setError(err.message); } finally { setSubmitting(false); }
  };

  const inputClass = "w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <Building className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          Field Agent Portal
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Log station visits and upload local ground-truth crime statistics.
        </p>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 rounded-xl flex items-center gap-3 border border-red-200 dark:border-red-800">
          <ShieldAlert className="w-5 h-5" /> {error}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: Data Entry Form */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                New Station Report
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Police Station Name</label>
                  <input required type="text" value={formData.station_name} onChange={(e) => setFormData({ ...formData, station_name: e.target.value })} className={inputClass} placeholder="e.g. Shivaji Nagar Police Station" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">District</label>
                  <input required type="text" value={formData.district} onChange={(e) => setFormData({ ...formData, district: e.target.value })} className={inputClass} placeholder="e.g. Pune" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">State</label>
                  <input required type="text" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} className={inputClass} placeholder="e.g. Maharashtra" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date of Visit</label>
                  <input required type="date" value={formData.visit_date} onChange={(e) => setFormData({ ...formData, visit_date: e.target.value })} className={inputClass} />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Monthly Crime Statistics Gathered</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-red-600 dark:text-red-400 mb-1">Violent Crimes</label>
                    <input type="number" min="0" value={formData.violent_crimes} onChange={(e) => setFormData({ ...formData, violent_crimes: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/20 rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-bold text-slate-900 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-amber-600 dark:text-amber-400 mb-1">Property Crimes</label>
                    <input type="number" min="0" value={formData.property_crimes} onChange={(e) => setFormData({ ...formData, property_crimes: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none font-bold text-slate-900 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-purple-600 dark:text-purple-400 mb-1">Sexual Crimes</label>
                    <input type="number" min="0" value={formData.sexual_crimes} onChange={(e) => setFormData({ ...formData, sexual_crimes: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/20 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none font-bold text-slate-900 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-1">Fraud/Cyber</label>
                    <input type="number" min="0" value={formData.fraud_crimes} onChange={(e) => setFormData({ ...formData, fraud_crimes: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-slate-900 dark:text-white" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Field Observations / Notes</label>
                <textarea rows="3" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} className={`${inputClass} resize-none`} placeholder="Any specific warnings, trends, or areas of concern mentioned by the station officer..." />
              </div>

              {successMsg && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 rounded-lg flex items-center gap-2 font-medium border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle className="w-5 h-5" /> {successMsg}
                </div>
              )}

              <button type="submit" disabled={submitting} className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all flex items-center justify-center disabled:from-blue-400 disabled:to-cyan-400 shadow-lg shadow-blue-500/20">
                {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Upload className="w-5 h-5 mr-2" />Upload Station Data</>}
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: Submission History Log */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-lg dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-700 h-[600px] overflow-hidden flex flex-col sticky top-24">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex-shrink-0">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                Your Recent Uploads
              </h2>
            </div>

            <div className="p-4 flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-800/30 scrollbar-thin">
              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-blue-600 dark:text-blue-400" /></div>
              ) : reports.length === 0 ? (
                <div className="text-center text-slate-500 dark:text-slate-400 py-8 text-sm">You haven't uploaded any station reports yet. Your submitted reports will appear here.</div>
              ) : (
                <div className="space-y-4">
                  {reports.map((report) => (
                    <div key={report._id} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:border-blue-300 dark:hover:border-blue-600 transition-colors">
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm mb-1 line-clamp-1" title={report.station_name}>{report.station_name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-3"><MapPin className="w-3 h-3" />{report.district}, {report.state}</p>
                      <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-700">
                        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1"><Calendar className="w-3 h-3" />{report.visit_date}</span>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${report.status === "approved" ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400" : report.status === "rejected" ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400" : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"}`}>{report.status.replace("_", " ")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
