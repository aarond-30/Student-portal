import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function PerformanceChart() {

  const data = [
    {
      subject: "Maths",
      marks: 92,
    },
    {
      subject: "DBMS",
      marks: 85,
    },
    {
      subject: "AI",
      marks: 96,
    },
    {
      subject: "OS",
      marks: 88,
    },
  ];

  return (

    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        Student Performance
      </h2>

      <div className="h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <XAxis dataKey="subject" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="marks"
              fill="#8b5cf6"
              radius={[10, 10, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );
}

export default PerformanceChart;