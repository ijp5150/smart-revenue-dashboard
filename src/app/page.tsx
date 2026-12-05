export default function AdminPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <p>Total Penerimaan</p>
          <h2 className="text-2xl font-bold">
            Rp0
          </h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <p>Jumlah Billing</p>
          <h2 className="text-2xl font-bold">
            0
          </h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <p>Wajib Bayar</p>
          <h2 className="text-2xl font-bold">
            0
          </h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <p>Status Rekon</p>
          <h2 className="text-2xl font-bold">
            -
          </h2>
        </div>
      </div>
    </div>
  );
}