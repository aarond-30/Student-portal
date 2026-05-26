import { motion } from "framer-motion";

import Layout from "../components/Layout";

function Marks() {

  const subjects = [
    {
      subject: "Mathematics",
      marks: 95,
    },
    {
      subject: "Data Structures",
      marks: 88,
    },
    {
      subject: "Operating Systems",
      marks: 91,
    },
    {
      subject: "DBMS",
      marks: 84,
    },
    {
      subject: "Computer Networks",
      marks: 90,
    },
  ];

  const total =
    subjects.reduce(
      (sum, item) =>
        sum + item.marks,
      0
    );

  const percentage =
    (
      total /
      (subjects.length * 100)
    ) * 100;

  const gpa = (
    percentage / 10
  ).toFixed(1);

  return (

    <Layout
      title="Marks Management"
      subtitle="Student academic performance"
    >

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/5 border border-white/10 p-6 rounded-2xl"
        >

          <h2 className="text-slate-400">
            Total Marks
          </h2>

          <p className="text-4xl font-bold mt-3">
            {total}
          </p>

        </motion.div>

        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/5 border border-white/10 p-6 rounded-2xl"
        >

          <h2 className="text-slate-400">
            Percentage
          </h2>

          <p className="text-4xl font-bold mt-3 text-green-400">
            {percentage.toFixed(1)}%
          </p>

        </motion.div>

        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/5 border border-white/10 p-6 rounded-2xl"
        >

          <h2 className="text-slate-400">
            GPA
          </h2>

          <p className="text-4xl font-bold mt-3 text-violet-400">
            {gpa}
          </p>

        </motion.div>

      </div>

      {/* Subject Marks */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Subject Performance
        </h2>

        <div className="space-y-5">

          {subjects.map(
            (item, index) => (

              <div
                key={index}
                className="bg-[#111827] p-5 rounded-2xl"
              >

                <div className="flex justify-between mb-3">

                  <h3 className="text-lg font-semibold">
                    {item.subject}
                  </h3>

                  <span className="text-violet-400 font-bold">
                    {item.marks}/100
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden">

                  <div
                    className="bg-gradient-to-r from-violet-600 to-indigo-600 h-3 rounded-full"
                    style={{
                      width: `${item.marks}%`,
                    }}
                  ></div>

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </Layout>

  );
}

export default Marks;