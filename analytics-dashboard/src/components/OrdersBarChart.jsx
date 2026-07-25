import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { monthlyStats } from "../data/mockData";
import ChartCard from "./ChartCard";

export default function OrdersBarChart() {
  return (
    <ChartCard title="Users vs Orders" subtitle="New users and orders per month">
      <div className="h-[210px] xs:h-[220px] sm:h-[250px] md:h-[270px] lg:h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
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
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #eee" }}
            />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} iconSize={10} />
            <Bar
              dataKey="users"
              fill="#4f6bf6"
              radius={[3, 3, 0, 0]}
              name="Users"
              maxBarSize={32}
            />
            <Bar
              dataKey="orders"
              fill="#22c55e"
              radius={[3, 3, 0, 0]}
              name="Orders"
              maxBarSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
