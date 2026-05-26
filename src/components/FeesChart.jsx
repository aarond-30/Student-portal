import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function FeesChart() {

  const data = [
    {
      month: "Jan",
      amount: 40000,
    },
    {
      month: "Feb",
      amount: 55000,
    },
    {
      month: "Mar",
      amount: 70000,
    },
    {
      month: "Apr",
      amount: 85000,
    },
  ];

  return (

    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        Fees Collection
      </h2>

      <div className="h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="amount"
              stroke="#06b6d4"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  );
}

export default FeesChart;