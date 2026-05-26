import Layout from "../components/StudentLayout";

function StudentAttendance() {

  return (

    <Layout
      title="Attendance"
      subtitle="Track your attendance"
    >

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Attendance Details
        </h2>

        <div className="space-y-4">

          <div className="bg-[#111827] p-5 rounded-2xl flex justify-between">
            <span>Mathematics</span>
            <span className="text-green-400">
              95%
            </span>
          </div>

          <div className="bg-[#111827] p-5 rounded-2xl flex justify-between">
            <span>DBMS</span>
            <span className="text-yellow-400">
              82%
            </span>
          </div>

          <div className="bg-[#111827] p-5 rounded-2xl flex justify-between">
            <span>AI</span>
            <span className="text-green-400">
              91%
            </span>
          </div>

        </div>

      </div>

    </Layout>

  );
}

export default StudentAttendance;