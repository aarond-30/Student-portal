import Layout from "../components/StudentLayout";

function StudentFees() {

  return (

    <Layout
      title="Fees"
      subtitle="Track your fee payments"
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-green-600 p-6 rounded-2xl">
          <h2 className="text-xl">
            Paid Fees
          </h2>

          <p className="text-4xl font-bold mt-4">
            ₹85,000
          </p>
        </div>

        <div className="bg-red-600 p-6 rounded-2xl">
          <h2 className="text-xl">
            Pending Fees
          </h2>

          <p className="text-4xl font-bold mt-4">
            ₹5,000
          </p>
        </div>

      </div>

    </Layout>

  );
}

export default StudentFees;