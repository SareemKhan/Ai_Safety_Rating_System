const FeatureCard = ({ icon, title, description, gradient, delay = 0 }) => (
  <div
    className={`group bg-white dark:bg-slate-800/50 dark:border-slate-700/50 rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-500/5 transition-all duration-500 border border-slate-100 dark:border-slate-700 hover:-translate-y-2 cursor-default opacity-0 animate-fade-in-up`}
    style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
  >
    <div
      className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
    >
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
      {title}
    </h3>
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
      {description}
    </p>
  </div>
);

export default FeatureCard;