import Layout from "../components/StudentLayout";

function StudentProfile() {

  return (

    <Layout
      title="Student Profile"
      subtitle="Your personal details"
    >

      <div className="bg-white/5 border border-white/10 rounded-2xl p-8">

        <div className="flex flex-col items-center">

          <div className="w-28 h-28 rounded-full bg-violet-600 flex items-center justify-center text-4xl font-bold mb-5">
            S
          </div>

          <h2 className="text-3xl font-bold">
            Student Name
          </h2>

          <p className="text-slate-400 mt-2">
            AIML Department
          </p>

        </div>

      </div>

    </Layout>

  );
}

export default StudentProfile;