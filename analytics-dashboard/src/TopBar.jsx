import { FaUserCircle, FaBell, FaBars } from "react-icons/fa";

export default function Topbar({ onMenuToggle }) {
  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-30 shrink-0">
      <div className="flex items-center justify-between px-3 sm:px-5 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-4 lg:py-5 gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <button
            onClick={onMenuToggle}
            className="md:hidden p-1.5 -ml-1.5 rounded-lg hover:bg-gray-100 active:bg-gray-200 text-gray-600 flex-shrink-0"
            aria-label="Open menu"
          >
            <FaBars size={17} className="sm:text-[18px]" />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="text-[17px] sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 leading-tight truncate">
              Overview
            </h1>
            <p className="hidden xs:block text-[11px] sm:text-xs md:text-sm text-gray-500 leading-tight truncate mt-0.5">
              Welcome back — here's what's happening today.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 lg:gap-4 flex-shrink-0">
          <button
            className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 active:bg-gray-200 relative"
            aria-label="Notifications"
          >
            <FaBell size={14} className="sm:text-[15px] md:text-base text-gray-500" />
            <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full" />
          </button>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <FaUserCircle
              size={22}
              className="sm:text-2xl md:text-[26px] lg:text-[28px] text-gray-400 flex-shrink-0"
            />
            <span className="hidden sm:block text-xs sm:text-sm font-medium text-gray-700">
              Admin
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
