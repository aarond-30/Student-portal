import Layout from "../components/StudentLayout";

function StudentMarks() {

  return (

    <Layout
      title="Marks"
      subtitle="View your marks"
    >

      <div className="space-y-5">

        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex justify-between">
          <span>Mathematics</span>
          <span className="text-violet-400">
            92
          </span>
        </div>

        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex justify-between">
          <span>DBMS</span>
          <span className="text-violet-400">
            88
          </span>
        </div>

        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex justify-between">
          <span>AI</span>
          <span className="text-violet-400">
            96
          </span>
        </div>

      </div>

    </Layout>

  );
}

export default StudentMarks;