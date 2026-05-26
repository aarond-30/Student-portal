import {
  Users,
  GraduationCap,
  DollarSign,
  Calendar,
  ClipboardCheck,
} from "lucide-react";

import { motion } from "framer-motion";

import Layout from "../components/Layout";

import { useTheme } from "../context/ThemeContext";

/* Charts */
import AttendanceChart from "../components/AttendanceChart";
import PerformanceChart from "../components/PerformanceChart";
import FeesChart from "../components/FeesChart";

function Dashboard() {

  const { darkMode } = useTheme();

  const activities = [
    "Rahul paid semester fees",
    "Attendance updated",
    "New student registered",
    "Marks uploaded",
  ];

  const events = [
    "AI Workshop - May 28",
    "Hackathon - June 2",
    "Semester Exams - June 10",
    "Sports Day - June 18",
  ];

  const rankers = [
    {
      name: "Rahul Sharma",
      cgpa: "9.8",
      dept: "CSE",
    },
    {
      name: "Ananya",
      cgpa: "9.7",
      dept: "AIML",
    },
    {
      name: "Kiran",
      cgpa: "9.6",
      dept: "ECE",
    },
  ];

  return (

    <Layout
      title="Welcome Back, Admin"
      subtitle="Atria Institute of Technology Dashboard"
    >

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        {/* Students */}
        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="bg-gradient-to-r from-violet-600 to-indigo-600 p-6 rounded-2xl shadow-lg"
        >

          <Users size={35} />

          <h2 className="mt-4 text-slate-200">
            Total Students
          </h2>

          <p className="text-4xl font-bold mt-2">
            1250
          </p>

        </motion.div>

        {/* Teachers */}
        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="bg-gradient-to-r from-cyan-600 to-blue-600 p-6 rounded-2xl shadow-lg"
        >

          <GraduationCap size={35} />

          <h2 className="mt-4 text-slate-200">
            Teachers
          </h2>

          <p className="text-4xl font-bold mt-2">
            84
          </p>

        </motion.div>

        {/* Attendance */}
        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-2xl shadow-lg"
        >

          <ClipboardCheck size={35} />

          <h2 className="mt-4 text-slate-200">
            Attendance
          </h2>

          <p className="text-4xl font-bold mt-2">
            92%
          </p>

        </motion.div>

        {/* Fees */}
        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="bg-gradient-to-r from-pink-600 to-rose-600 p-6 rounded-2xl shadow-lg"
        >

          <DollarSign size={35} />

          <h2 className="mt-4 text-slate-200">
            Pending Fees
          </h2>

          <p className="text-4xl font-bold mt-2">
            ₹2.4L
          </p>

        </motion.div>

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

        <AttendanceChart />

        <PerformanceChart />

      </div>

      {/* Fees Chart */}
      <div className="mb-8">

        <FeesChart />

      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

        {/* Activities */}
        <motion.div
          whileHover={{
            scale: 1.02,
          }}
          className={`rounded-2xl p-6 border transition-all duration-300 ${
            darkMode
              ? "bg-white/5 border-white/10"
              : "bg-white border-gray-200 shadow-md"
          }`}
        >

          <h2 className="text-xl font-semibold mb-5">
            Recent Activities
          </h2>

          <div className="space-y-4">

            {activities.map((activity, index) => (

              <div
                key={index}
                className={`p-4 rounded-xl transition ${
                  darkMode
                    ? "bg-white/5 hover:bg-white/10"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {activity}
              </div>

            ))}

          </div>

        </motion.div>

        {/* Events */}
        <motion.div
          whileHover={{
            scale: 1.02,
          }}
          className={`rounded-2xl p-6 border transition-all duration-300 ${
            darkMode
              ? "bg-white/5 border-white/10"
              : "bg-white border-gray-200 shadow-md"
          }`}
        >

          <h2 className="text-xl font-semibold mb-5">
            Upcoming Events
          </h2>

          <div className="space-y-4">

            {events.map((event, index) => (

              <div
                key={index}
                className={`flex items-center gap-4 p-4 rounded-xl transition ${
                  darkMode
                    ? "bg-white/5 hover:bg-white/10"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >

                <Calendar className="text-violet-400" />

                <p>{event}</p>

              </div>

            ))}

          </div>

        </motion.div>

        {/* Rankers */}
        <motion.div
          whileHover={{
            scale: 1.02,
          }}
          className={`rounded-2xl p-6 border transition-all duration-300 ${
            darkMode
              ? "bg-white/5 border-white/10"
              : "bg-white border-gray-200 shadow-md"
          }`}
        >

          <h2 className="text-xl font-semibold mb-5">
            Top Rankers
          </h2>

          <div className="space-y-4">

            {rankers.map((student, index) => (

              <div
                key={index}
                className={`p-4 rounded-xl flex justify-between items-center transition ${
                  darkMode
                    ? "bg-white/5 hover:bg-white/10"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >

                <div>

                  <h3 className="font-semibold">
                    {student.name}
                  </h3>

                  <p className="text-slate-400 text-sm">
                    {student.dept}
                  </p>

                </div>

                <div className="text-violet-400 font-bold">
                  {student.cgpa}
                </div>

              </div>

            ))}

          </div>

        </motion.div>

      </div>

      {/* Quick Actions */}
      <motion.div
        whileHover={{
          scale: 1.01,
        }}
        className={`rounded-2xl p-6 border transition-all duration-300 ${
          darkMode
            ? "bg-white/5 border-white/10"
            : "bg-white border-gray-200 shadow-md"
        }`}
      >

        <h2 className="text-xl font-semibold mb-6">
          Quick Actions
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <button
            onClick={() => window.location.href = "/students"}
            className="bg-violet-600 hover:bg-violet-700 text-white p-4 rounded-xl transition"
          >
            + Add Student
          </button>

          <button
            onClick={() => window.location.href = "/marks"}
            className="bg-cyan-600 hover:bg-cyan-700 text-white p-4 rounded-xl transition"
          >
            + Upload Marks
          </button>

          <button
            onClick={() => window.location.href = "/attendance"}
            className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl transition"
          >
            + Attendance
          </button>

          <button
            onClick={() => window.location.href = "/reports"}
            className="bg-pink-600 hover:bg-pink-700 text-white p-4 rounded-xl transition"
          >
            + Reports
          </button>

        </div>

      </motion.div>

    </Layout>

  );
}

export default Dashboard;