import { prisma } from "@/lib/prisma";

export default async function AnalyticsPage() {
  const topBK = await prisma.$queryRaw<
    {
      taxpayerName: string;
      total: number;
    }[]
  >`
    SELECT
      t."taxpayerName",
      SUM(bd.amount)::numeric AS total
    FROM "BillingDetail" bd
    JOIN "BillingTransaction" bt
      ON bd."billingId" = bt.id
    JOIN "Taxpayer" t
      ON bt."taxpayerId" = t.id
    JOIN "RevenueType" rt
      ON bd."revenueTypeId" = rt.id
    WHERE rt.code = 'BK'
    GROUP BY t."taxpayerName"
    ORDER BY total DESC
    LIMIT 10
  `;

  const topBM = await prisma.$queryRaw<
    {
      taxpayerName: string;
      total: number;
    }[]
  >`
    SELECT
      t."taxpayerName",
      SUM(bd.amount)::numeric AS total
    FROM "BillingDetail" bd
    JOIN "BillingTransaction" bt
      ON bd."billingId" = bt.id
    JOIN "Taxpayer" t
      ON bt."taxpayerId" = t.id
    JOIN "RevenueType" rt
      ON bd."revenueTypeId" = rt.id
    WHERE rt.code = 'BM'
    GROUP BY t."taxpayerName"
    ORDER BY total DESC
    LIMIT 10
  `;

  const topCukai = await prisma.$queryRaw<
    {
      taxpayerName: string;
      total: number;
    }[]
  >`
    SELECT
      t."taxpayerName",
      SUM(bd.amount)::numeric AS total
    FROM "BillingDetail" bd
    JOIN "BillingTransaction" bt
      ON bd."billingId" = bt.id
    JOIN "Taxpayer" t
      ON bt."taxpayerId" = t.id
    JOIN "RevenueType" rt
      ON bd."revenueTypeId" = rt.id
    WHERE rt.code IN ('CHT','CEA','CMMEA')
    GROUP BY t."taxpayerName"
    ORDER BY total DESC
    LIMIT 10
  `;

  const revenueComposition = await prisma.$queryRaw<
    {
      revenueName: string;
      total: number;
    }[]
  >`
    SELECT
      rt.name AS "revenueName",
      SUM(bd.amount)::numeric AS total
    FROM "BillingDetail" bd
    JOIN "RevenueType" rt
      ON bd."revenueTypeId" = rt.id
    GROUP BY rt.name
    ORDER BY total DESC
  `;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Analytics
      </h1>

      <div className="grid gap-8">

        {/* Top BK */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">
            Top 10 Pembayar Bea Keluar
          </h2>

          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left">Wajib Bayar</th>
                <th className="text-right">Nilai</th>
              </tr>
            </thead>

            <tbody>
              {topBK.map((item, index) => (
                <tr key={index}>
                  <td>{item.taxpayerName}</td>

                  <td className="text-right">
                    Rp{" "}
                    {Number(item.total).toLocaleString(
                      "id-ID"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top BM */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">
            Top 10 Pembayar Bea Masuk
          </h2>

          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left">Wajib Bayar</th>
                <th className="text-right">Nilai</th>
              </tr>
            </thead>

            <tbody>
              {topBM.map((item, index) => (
                <tr key={index}>
                  <td>{item.taxpayerName}</td>

                  <td className="text-right">
                    Rp{" "}
                    {Number(item.total).toLocaleString(
                      "id-ID"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Cukai */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">
            Top 10 Pembayar Cukai
          </h2>

          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left">Wajib Bayar</th>
                <th className="text-right">Nilai</th>
              </tr>
            </thead>

            <tbody>
              {topCukai.map((item, index) => (
                <tr key={index}>
                  <td>{item.taxpayerName}</td>

                  <td className="text-right">
                    Rp{" "}
                    {Number(item.total).toLocaleString(
                      "id-ID"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Komposisi Penerimaan */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">
            Komposisi Penerimaan
          </h2>

          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left">
                  Jenis Penerimaan
                </th>

                <th className="text-right">
                  Nilai
                </th>
              </tr>
            </thead>

            <tbody>
              {revenueComposition.map(
                (item, index) => (
                  <tr key={index}>
                    <td>
                      {item.revenueName}
                    </td>

                    <td className="text-right">
                      Rp{" "}
                      {Number(
                        item.total
                      ).toLocaleString("id-ID")}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}