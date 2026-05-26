import Layout from "../components/Layout";

function Profile() {

  const student = {
    name: "Rahul Sharma",
    dept: "CSE",
    cgpa: "9.8",
    attendance: "95%",
    email: "rahul@atria.edu",
  };

  return (

    <Layout
      title="Student Profile"
      subtitle="Detailed student information"
    >

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

        <div className="flex flex-col md:flex-row gap-8 items-center">

          <div className="w-36 h-36 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center justify-center text-6xl font-bold">

            {student.name.charAt(0)}

          </div>

          <div>

            <h2 className="text-4xl font-bold">
              {student.name}
            </h2>

            <p className="text-violet-400 mt-2">
              {student.dept}
            </p>

            <p className="mt-4">
              CGPA:
              <span className="text-violet-400 ml-2">
                {student.cgpa}
              </span>
            </p>

            <p className="mt-2">
              Attendance:
              <span className="text-green-400 ml-2">
                {student.attendance}
              </span>
            </p>

            <p className="mt-2">
              Email:
              <span className="ml-2">
                {student.email}
              </span>
            </p>

          </div>

        </div>

      </div>

    </Layout>

  );
}

export default Profile;