import { FaArrowUp, FaArrowDown } from "react-icons/fa";

export default function KpiCard({ label, value, change, trend }) {
  const isUp = trend === "up";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3.5 xs:p-4 sm:p-5 flex flex-col gap-1 xs:gap-1.5 sm:gap-2 min-w-0">
      <p className="text-[11px] xs:text-xs sm:text-sm text-gray-500 font-medium leading-snug break-words">
        {label}
      </p>
      <p className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 leading-tight break-words">
        {value}
      </p>
      <div
        className={`flex flex-wrap items-center gap-1 text-[11px] xs:text-xs sm:text-sm font-medium ${
          isUp ? "text-green-600" : "text-red-500"
        }`}
      >
        {isUp ? (
          <FaArrowUp size={9} className="xs:text-[10px] sm:text-[11px] flex-shrink-0" />
        ) : (
          <FaArrowDown size={9} className="xs:text-[10px] sm:text-[11px] flex-shrink-0" />
        )}
        <span className="flex-shrink-0">{change}</span>
        <span className="text-gray-400 font-normal hidden xs:inline-block whitespace-nowrap">
          vs last month
        </span>
      </div>
    </div>
  );
}
