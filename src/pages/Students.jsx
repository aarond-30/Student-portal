import { useState } from "react";

import {
  Search,
  Plus,
  Filter,
} from "lucide-react";

import Layout from "../components/Layout";

import toast from "react-hot-toast";

function Students() {

  // Students State
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      dept: "CSE",
      cgpa: "9.8",
      attendance: "95%",
    },
    {
      id: 2,
      name: "Ananya",
      dept: "AIML",
      cgpa: "9.6",
      attendance: "93%",
    },
    {
      id: 3,
      name: "Kiran",
      dept: "ECE",
      cgpa: "9.2",
      attendance: "90%",
    },
    {
      id: 4,
      name: "Arjun",
      dept: "MECH",
      cgpa: "8.9",
      attendance: "88%",
    },
  ]);

  // Search
  const [search, setSearch] =
    useState("");

  // Modal State
  const [showModal, setShowModal] =
    useState(false);

  // New Student Form
  const [newStudent, setNewStudent] =
    useState({
      name: "",
      dept: "",
      cgpa: "",
      attendance: "",
    });

  // Filter Students
  const filteredStudents =
    students.filter((student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  // Add Student Function
  const handleAddStudent = () => {

    if (
      !newStudent.name ||
      !newStudent.dept ||
      !newStudent.cgpa ||
      !newStudent.attendance
    ) {

      toast.error(
        "Please fill all fields"
      );

      return;

    }

    const student = {
      id: students.length + 1,
      ...newStudent,
    };

    setStudents([
      ...students,
      student,
    ]);

    toast.success(
      "Student added successfully"
    );

    setNewStudent({
      name: "",
      dept: "",
      cgpa: "",
      attendance: "",
    });

    setShowModal(false);

  };

  return (

    <Layout
      title="Students"
      subtitle="Manage all student records"
    >

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

        {/* Add Student Button */}
        <button
          onClick={() =>
            setShowModal(true)
          }
          className="bg-violet-600 hover:bg-violet-700 px-5 py-3 rounded-xl flex items-center gap-2 transition w-fit"
        >

          <Plus size={20} />

          Add Student

        </button>

      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">

        {/* Search */}
        <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex-1">

          <Search
            size={18}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="bg-transparent outline-none ml-3 w-full text-white"
          />

        </div>

        {/* Filter */}
        <button className="bg-white/5 border border-white/10 px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-white/10 transition">

          <Filter size={18} />

          Filter

        </button>

      </div>

      {/* Student Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {filteredStudents.map(
          (student) => (

            <div
              key={student.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:scale-105 transition duration-300 shadow-lg"
            >

              {/* Profile */}
              <div className="flex items-center gap-4 mb-5">

                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center justify-center text-2xl font-bold">

                  {student.name.charAt(0)}

                </div>

                <div>

                  <h2 className="text-xl font-semibold">
                    {student.name}
                  </h2>

                  <p className="text-slate-400">
                    {student.dept}
                  </p>

                </div>

              </div>

              {/* Details */}
              <div className="space-y-3">

                <div className="flex justify-between">

                  <span className="text-slate-400">
                    CGPA
                  </span>

                  <span className="font-semibold text-violet-400">
                    {student.cgpa}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-slate-400">
                    Attendance
                  </span>

                  <span className="font-semibold text-green-400">
                    {student.attendance}
                  </span>

                </div>

              </div>

              {/* View Profile Button */}
              <button
                onClick={() =>
                  window.location.href =
                    "/profile"
                }
                className="w-full mt-6 bg-violet-600 hover:bg-violet-700 py-3 rounded-xl transition"
              >

                View Profile

              </button>

            </div>

          )
        )}

      </div>

      {/* Modal */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-[#111827] p-8 rounded-2xl w-full max-w-md border border-white/10">

            <h2 className="text-2xl font-bold mb-6">
              Add Student
            </h2>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Student Name"
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({
                    ...newStudent,
                    name:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 outline-none text-white"
              />

              <input
                type="text"
                placeholder="Department"
                value={newStudent.dept}
                onChange={(e) =>
                  setNewStudent({
                    ...newStudent,
                    dept:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 outline-none text-white"
              />

              <input
                type="text"
                placeholder="CGPA"
                value={newStudent.cgpa}
                onChange={(e) =>
                  setNewStudent({
                    ...newStudent,
                    cgpa:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 outline-none text-white"
              />

              <input
                type="text"
                placeholder="Attendance"
                value={
                  newStudent.attendance
                }
                onChange={(e) =>
                  setNewStudent({
                    ...newStudent,
                    attendance:
                      e.target.value,
                  })
                }
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 outline-none text-white"
              />

            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-6">

              <button
                onClick={
                  handleAddStudent
                }
                className="flex-1 bg-violet-600 hover:bg-violet-700 py-3 rounded-xl"
              >

                Save Student

              </button>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="flex-1 bg-red-500 hover:bg-red-600 py-3 rounded-xl"
              >

                Cancel

              </button>

            </div>

          </div>

        </div>

      )}

    </Layout>

  );
}

export default Students;