import { useMemo, useState } from "react";
import { FaSearch, FaSort, FaSortUp, FaSortDown } from "react-icons/fa";
import { transactions, categories, statuses } from "../data/mockData";

const statusStyles = {
  Completed: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Failed: "bg-red-100 text-red-700",
};

export default function TransactionsTable() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortConfig, setSortConfig] = useState({ key: "date", direction: "desc" });

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  const sortIcon = (key) => {
    if (sortConfig.key !== key)
      return <FaSort className="text-gray-300" size={10} />;
    return sortConfig.direction === "asc" ? (
      <FaSortUp className="text-brand-600" size={10} />
    ) : (
      <FaSortDown className="text-brand-600" size={10} />
    );
  };

  const visibleRows = useMemo(() => {
    let rows = [...transactions];

    if (category !== "All") {
      rows = rows.filter((row) => row.category === category);
    }
    if (status !== "All") {
      rows = rows.filter((row) => row.status === status);
    }
    if (search.trim() !== "") {
      const q = search.toLowerCase();
      rows = rows.filter(
        (row) =>
          row.customer.toLowerCase().includes(q) ||
          row.id.toLowerCase().includes(q)
      );
    }

    rows.sort((a, b) => {
      const { key, direction } = sortConfig;
      let valA = a[key];
      let valB = b[key];

      if (typeof valA === "string") {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return direction === "asc" ? -1 : 1;
      if (valA > valB) return direction === "asc" ? 1 : -1;
      return 0;
    });

    return rows;
  }, [search, category, status, sortConfig]);

  const columns = [
    { key: "id", label: "Transaction ID" },
    { key: "customer", label: "Customer" },
    { key: "category", label: "Category" },
    { key: "amount", label: "Amount" },
    { key: "status", label: "Status" },
    { key: "date", label: "Date" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3.5 xs:p-4 sm:p-5 min-w-0 w-full">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3 sm:mb-4 min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm xs:text-base sm:text-lg leading-tight truncate">
          Recent Transactions
        </h3>

        <div className="flex flex-col gap-2 w-full md:w-auto min-w-0">
          {/* Search box */}
          <div className="relative w-full">
            <FaSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 flex-shrink-0"
              size={12}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or ID..."
              className="w-full md:w-56 pl-8 pr-3 py-2 text-[12px] xs:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white min-w-0"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 w-full md:hidden">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="text-[12px] xs:text-sm border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white min-w-0 truncate"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="text-[12px] xs:text-sm border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white min-w-0 truncate"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden md:flex md:flex-row gap-2 md:gap-3 flex-nowrap">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white whitespace-nowrap"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white whitespace-nowrap"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mobile card-view (visible on <640px) */}
      <div className="block sm:hidden -mx-3.5 xs:-mx-4">
        <div className="space-y-2 px-3.5 xs:px-4">
          {visibleRows.length === 0 && (
            <div className="py-8 text-center text-xs text-gray-400">
              No transactions match your search/filters.
            </div>
          )}
          {visibleRows.map((row) => (
            <div
              key={row.id}
              className="border border-gray-100 rounded-lg p-3 bg-gray-50/50 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="min-w-0">
                  <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-0.5">
                    Transaction
                  </div>
                  <div className="font-semibold text-gray-900 text-xs xs:text-sm truncate">
                    {row.id}
                  </div>
                </div>
                <span
                  className={`text-[10px] xs:text-[11px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${statusStyles[row.status]}`}
                >
                  {row.status}
                </span>
              </div>
              <div className="space-y-1.5 text-[12px] xs:text-[13px]">
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500 flex-shrink-0">Customer</span>
                  <span className="text-gray-800 text-right truncate font-medium">
                    {row.customer}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500 flex-shrink-0">Category</span>
                  <span className="text-gray-800 text-right truncate">
                    {row.category}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pt-1 border-t border-gray-100">
                  <span className="text-gray-500 flex-shrink-0 text-[11px]">
                    {row.date}
                  </span>
                  <span className="font-bold text-gray-900 text-xs xs:text-sm">
                    ${row.amount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop / tablet table (>=640px) */}
      <div className="hidden sm:block overflow-x-auto -mx-3.5 xs:-mx-4 sm:-mx-5 px-3.5 xs:px-4 sm:px-5">
        <table className="w-full text-[12px] xs:text-[13px] sm:text-sm min-w-[560px]">
          <thead>
            <tr className="border-b border-gray-100 text-left text-gray-500">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="py-2 px-2 sm:px-3 font-medium cursor-pointer select-none whitespace-nowrap"
                >
                  <span className="flex items-center gap-1.5">
                    {col.label}
                    {sortIcon(col.key)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="py-2 px-2 sm:px-3 font-medium text-gray-900 whitespace-nowrap">
                  {row.id}
                </td>
                <td className="py-2 px-2 sm:px-3 whitespace-nowrap">
                  {row.customer}
                </td>
                <td className="py-2 px-2 sm:px-3 whitespace-nowrap">
                  {row.category}
                </td>
                <td className="py-2 px-2 sm:px-3 whitespace-nowrap font-semibold">
                  ${row.amount.toFixed(2)}
                </td>
                <td className="py-2 px-2 sm:px-3 whitespace-nowrap">
                  <span
                    className={`text-[11px] xs:text-xs font-semibold px-2 py-0.5 rounded-full inline-block ${statusStyles[row.status]}`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="py-2 px-2 sm:px-3 whitespace-nowrap text-gray-500">
                  {row.date}
                </td>
              </tr>
            ))}

            {visibleRows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-8 text-center text-xs sm:text-sm text-gray-400"
                >
                  No transactions match your search/filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-[11px] xs:text-xs text-gray-400 mt-3 xs:mt-4">
        Showing {visibleRows.length} of {transactions.length} transactions
      </p>
    </div>
  );
}
