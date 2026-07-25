import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { monthlyStats } from "../data/mockData";
import ChartCard from "./ChartCard";

export default function RevenueLineChart() {
  return (
    <ChartCard title="Revenue Trend" subtitle="Monthly revenue, in USD">
      <div className="h-[210px] xs:h-[220px] sm:h-[250px] md:h-[270px] lg:h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={monthlyStats}
            margin={{ top: 5, right: 8, left: -18, bottom: -5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: "#f0f0f0" }}
            />
            <YAxis
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: "#f0f0f0" }}
              width={40}
            />
            <Tooltip
              formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #eee" }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#4f6bf6"
              strokeWidth={2.25}
              dot={{ r: 2 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
