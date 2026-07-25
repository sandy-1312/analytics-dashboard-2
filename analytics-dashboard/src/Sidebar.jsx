import {
  FaChartLine,
  FaHome,
  FaShoppingCart,
  FaUsers,
  FaCog,
  FaTimes,
} from "react-icons/fa";

const navItems = [
  { label: "Overview", icon: FaHome, active: true },
  { label: "Analytics", icon: FaChartLine, active: false },
  { label: "Orders", icon: FaShoppingCart, active: false },
  { label: "Customers", icon: FaUsers, active: false },
  { label: "Settings", icon: FaCog, active: false },
];

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-[1px]"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed md:static top-0 left-0 z-50 h-screen md:h-screen md:sticky shrink-0
          w-[82vw] max-w-[260px] sm:w-60 md:w-60 lg:w-64
          bg-white border-r border-gray-100 flex flex-col
          transition-transform duration-300 ease-out
          ${open ? "translate-x-0 shadow-2xl" : "-translate-x-full shadow-none"} md:translate-x-0 md:shadow-none`}
        aria-hidden={!open && typeof window !== "undefined" && window.innerWidth < 768}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 md:px-5 lg:px-6 py-3 sm:py-4 md:py-4 lg:py-5 border-b border-gray-50">
          <span className="font-bold text-base sm:text-lg md:text-lg lg:text-xl text-brand-600 truncate">
            Insight
          </span>
          <button
            className="md:hidden p-1.5 -mr-1.5 rounded-lg hover:bg-gray-100 text-gray-500 active:bg-gray-200"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <FaTimes size={16} />
          </button>
        </div>

        <nav className="flex-1 px-2 sm:px-3 md:px-3 py-3 sm:py-4 space-y-0.5 sm:space-y-1 overflow-y-auto no-scrollbar">
          {navItems.map(({ label, icon: Icon, active }) => (
            <a
              key={label}
              href="#"
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2 sm:gap-2.5 md:gap-3 px-3 py-2.25 rounded-lg text-[13px] sm:text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-50 text-brand-700"
                  : "text-gray-600 hover:bg-gray-50 active:bg-gray-100"
              }`}
            >
              <Icon size={14} className="sm:text-[15px] flex-shrink-0" />
              <span className="truncate">{label}</span>
            </a>
          ))}
        </nav>

        <div className="px-4 sm:px-5 md:px-5 lg:px-6 py-3 sm:py-4 md:py-4 lg:py-5 text-[10px] sm:text-xs text-gray-400 border-t border-gray-100 leading-snug">
          Interactive Analytics Dashboard
        </div>
      </aside>
    </>
  );
}
