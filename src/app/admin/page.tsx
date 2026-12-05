import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const taxpayerCount =
    await prisma.taxpayer.count();

  const billingCount =
    await prisma.billingTransaction.count();

  const rekonCount =
    await prisma.billingTransaction.count({
      where: {
        status: "Rekon - CEISA",
      },
    });

  const revenue =
    await prisma.billingDetail.aggregate({
      _sum: {
        amount: true,
      },
    });

  const totalRevenue =
    Number(
      revenue._sum.amount ?? 0
    );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">
            Total Billing
          </p>

          <h2 className="text-3xl font-bold">
            {billingCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">
            Wajib Bayar
          </p>

          <h2 className="text-3xl font-bold">
            {taxpayerCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">
            Rekon CEISA
          </p>

          <h2 className="text-3xl font-bold">
            {rekonCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">
            Total Penerimaan
          </p>

          <h2 className="text-xl font-bold">
            Rp{" "}
            {totalRevenue.toLocaleString(
              "id-ID"
            )}
          </h2>
        </div>
      </div>
    </div>
  );
}