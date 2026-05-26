import Layout from "../components/StudentLayout";

function StudentDashboard() {

  return (

    <Layout
      title="Welcome Back, Student"
      subtitle="Atria Student Dashboard"
    >

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-violet-600 p-6 rounded-2xl">
          <h2 className="text-xl font-semibold">
            Attendance
          </h2>

          <p className="text-4xl font-bold mt-4">
            92%
          </p>
        </div>

        <div className="bg-cyan-600 p-6 rounded-2xl">
          <h2 className="text-xl font-semibold">
            CGPA
          </h2>

          <p className="text-4xl font-bold mt-4">
            9.2
          </p>
        </div>

        <div className="bg-green-600 p-6 rounded-2xl">
          <h2 className="text-xl font-semibold">
            Fees Paid
          </h2>

          <p className="text-4xl font-bold mt-4">
            ₹85K
          </p>
        </div>

        <div className="bg-pink-600 p-6 rounded-2xl">
          <h2 className="text-xl font-semibold">
            Semester
          </h2>

          <p className="text-4xl font-bold mt-4">
            6th
          </p>
        </div>

      </div>

    </Layout>

  );
}

export default StudentDashboard;