import Layout from "../components/Layout";

function Reports() {

  return (

    <Layout
      title="Reports & Analytics"
      subtitle="Student performance insights"
    >

      <div className="bg-white/5 border border-white/10 rounded-2xl p-10">

        <h2 className="text-3xl font-bold mb-4">
          Reports Dashboard
        </h2>

        <p className="text-slate-400">
          Charts and analytics will appear here.
        </p>

      </div>

    </Layout>

  );
}

export default Reports;