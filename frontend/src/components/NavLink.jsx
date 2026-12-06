const NavLink = ({ children, onClick, active }) => {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
        active
          ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50"
          : "text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
      }`}
    >
      {children}
    </button>
  );
};

export default NavLink;