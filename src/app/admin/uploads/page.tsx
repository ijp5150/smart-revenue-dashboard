"use client";

import { useEffect, useState } from "react";

type Period = {
  id: string;
  name: string;
};

export default function UploadPage() {
  const [result, setResult] = useState<any>(null);
  const [periods, setPeriods] = useState<Period[]>([]);
  const [periodId, setPeriodId] = useState("");

  useEffect(() => {
    loadPeriods();
  }, []);

  async function loadPeriods() {
    const response = await fetch("/api/periods");
    const data = await response.json();

    setPeriods(data);

    if (data.length > 0) {
      setPeriodId(data[0].id);
    }
  }

  async function handleUpload(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    formData.append("periodId", periodId);

    const response = await fetch(
      "/api/upload-billing",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    setResult(data);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Upload Billing
      </h1>

      <form
        onSubmit={handleUpload}
        className="bg-white p-6 rounded-lg shadow space-y-4"
      >
        <div>
          <label className="block mb-2 font-medium">
            Periode
          </label>

          <select
            className="border rounded px-3 py-2 w-full"
            value={periodId}
            onChange={(e) =>
              setPeriodId(e.target.value)
            }
          >
            {periods.map((p) => (
              <option
                key={p.id}
                value={p.id}
              >
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            File Billing
          </label>

          <input
            type="file"
            name="file"
            accept=".xlsx,.xls"
            required
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Import Billing
        </button>
      </form>

      {result && (
        <div className="mt-6">
          <h2 className="font-bold mb-3">
            Hasil Import
          </h2>

          <pre className="bg-slate-100 p-4 overflow-auto rounded">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}