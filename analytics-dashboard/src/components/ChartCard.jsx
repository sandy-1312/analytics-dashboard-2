export default function ChartCard({ title, subtitle, children }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3.5 xs:p-4 sm:p-5 min-w-0 w-full overflow-hidden">
      <div className="mb-2.5 xs:mb-3 sm:mb-4 min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm xs:text-base sm:text-lg leading-tight truncate">
          {title}
        </h3>
        {subtitle && (
          <p className="text-[11px] xs:text-xs sm:text-sm text-gray-500 mt-0.5 leading-snug break-words">
            {subtitle}
          </p>
        )}
      </div>
      <div className="min-w-0 w-full">{children}</div>
    </div>
  );
}
