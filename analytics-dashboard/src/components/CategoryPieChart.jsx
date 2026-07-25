import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { categoryBreakdown, PIE_COLORS } from "../data/mockData";
import ChartCard from "./ChartCard";

export default function CategoryPieChart() {
  return (
    <ChartCard title="Sales by Category" subtitle="Share of total revenue">
      <div className="h-[240px] xs:h-[250px] sm:h-[270px] md:h-[270px] lg:h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <Pie
              data={categoryBreakdown}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="42%"
              innerRadius={0}
              outerRadius={62}
              label={false}
            >
              {categoryBreakdown.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={PIE_COLORS[index % PIE_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => `$${value.toLocaleString()}`}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #eee" }}
            />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 4 }}
              iconSize={10}
              formatter={(value) => <span className="text-gray-700">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
