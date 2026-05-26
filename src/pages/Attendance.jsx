import { useState } from "react";

import { motion } from "framer-motion";

import Layout from "../components/Layout";

import { useTheme } from "../context/ThemeContext";

function Attendance() {

  const { darkMode } = useTheme();

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      status: "Present",
    },
    {
      id: 2,
      name: "Ananya",
      status: "Absent",
    },
    {
      id: 3,
      name: "Kiran",
      status: "Present",
    },
    {
      id: 4,
      name: "Arjun",
      status: "Present",
    },
  ]);

  const updateAttendance = (id, status) => {

    const updatedStudents = students.map((student) =>
      student.id === id
        ? { ...student, status }
        : student
    );

    setStudents(updatedStudents);

  };

  const presentCount = students.filter(
    (student) => student.status === "Present"
  ).length;

  const attendancePercentage =
    ((presentCount / students.length) * 100).toFixed(0);

  return (

    <Layout
      title="Attendance System"
      subtitle="Manage student attendance"
    >

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`p-6 rounded-2xl border transition ${
            darkMode
              ? "bg-white/5 border-white/10"
              : "bg-white border-gray-200 shadow-md"
          }`}
        >

          <h2 className="text-slate-400">
            Total Students
          </h2>

          <p className="text-4xl font-bold mt-3">
            {students.length}
          </p>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`p-6 rounded-2xl border transition ${
            darkMode
              ? "bg-white/5 border-white/10"
              : "bg-white border-gray-200 shadow-md"
          }`}
        >

          <h2 className="text-slate-400">
            Present Today
          </h2>

          <p className="text-4xl font-bold mt-3 text-green-400">
            {presentCount}
          </p>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`p-6 rounded-2xl border transition ${
            darkMode
              ? "bg-white/5 border-white/10"
              : "bg-white border-gray-200 shadow-md"
          }`}
        >

          <h2 className="text-slate-400">
            Attendance %
          </h2>

          <p className="text-4xl font-bold mt-3 text-violet-400">
            {attendancePercentage}%
          </p>

        </motion.div>

      </div>

      {/* Attendance List */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        className={`rounded-2xl p-6 border transition ${
          darkMode
            ? "bg-white/5 border-white/10"
            : "bg-white border-gray-200 shadow-md"
        }`}
      >

        <h2 className="text-2xl font-bold mb-6">
          Student Attendance
        </h2>

        <div className="space-y-4">

          {students.map((student) => (

            <div
              key={student.id}
              className={`p-5 rounded-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${
                darkMode
                  ? "bg-[#111827]"
                  : "bg-gray-100"
              }`}
            >

              {/* Student Info */}
              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center justify-center text-xl font-bold text-white">
                  {student.name.charAt(0)}
                </div>

                <div>

                  <h3 className="text-lg font-semibold">
                    {student.name}
                  </h3>

                  <p className="text-slate-400">
                    Status:

                    <span
                      className={`ml-2 font-semibold ${
                        student.status === "Present"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {student.status}
                    </span>

                  </p>

                </div>

              </div>

              {/* Buttons */}
              <div className="flex gap-4">

                <button
                  onClick={() =>
                    updateAttendance(student.id, "Present")
                  }
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl transition"
                >
                  Present
                </button>

                <button
                  onClick={() =>
                    updateAttendance(student.id, "Absent")
                  }
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl transition"
                >
                  Absent
                </button>

              </div>

            </div>

          ))}

        </div>

      </motion.div>

    </Layout>

  );
}

export default Attendance;