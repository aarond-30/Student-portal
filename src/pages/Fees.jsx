import { motion } from "framer-motion";

import Layout from "../components/Layout";

function Fees() {

  const students = [
    {
      name: "Rahul Sharma",
      paid: 85000,
      pending: 5000,
      status: "Partial",
    },
    {
      name: "Ananya",
      paid: 90000,
      pending: 0,
      status: "Paid",
    },
  ];

  const totalCollected =
    students.reduce(
      (sum, student) =>
        sum + student.paid,
      0
    );

  const totalPending =
    students.reduce(
      (sum, student) =>
        sum + student.pending,
      0
    );

  return (

    <Layout
      title="Fees Management"
      subtitle="Track student fee payments"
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
            Total Collected
          </h2>

          <p className="text-4xl font-bold mt-3 text-green-400">
            ₹{totalCollected}
          </p>

        </motion.div>

        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/5 border border-white/10 p-6 rounded-2xl"
        >

          <h2 className="text-slate-400">
            Pending Amount
          </h2>

          <p className="text-4xl font-bold mt-3 text-red-400">
            ₹{totalPending}
          </p>

        </motion.div>

      </div>

    </Layout>

  );
}

export default Fees;