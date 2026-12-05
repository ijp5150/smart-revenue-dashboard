"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  CalendarRange,
} from "lucide-react";
import toast from "react-hot-toast";

interface Period {
  id: string;
  year: number;
  month: number;
  name: string;
}

export default function PeriodPage() {
  const [periods, setPeriods] = useState<Period[]>([]);
  const [year, setYear] = useState("2027");
  const [month, setMonth] = useState("1");

  const [editingId, setEditingId] = useState("");
  const [editName, setEditName] = useState("");

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const PAGE_SIZE = 10;

  async function loadPeriods() {
    const res = await fetch("/api/periods");
    const data: Period[] = await res.json();

    data.sort((a, b) => {
      if (a.year !== b.year) {
        return b.year - a.year;
      }

      return b.month - a.month;
    });

    setPeriods(data);
  }

  useEffect(() => {
    loadPeriods();
  }, []);

  async function createPeriod() {
    try {
      await fetch("/api/periods", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          year,
          month,
        }),
      });

      toast.success("Periode berhasil ditambahkan");

      setMonth("1");

      await loadPeriods();
    } catch {
      toast.error("Gagal menambahkan periode");
    }
  }

  async function generateYear() {
    setLoading(true);

    try {
      await fetch("/api/periods/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          year,
        }),
      });

      toast.success("12 periode berhasil dibuat");

      await loadPeriods();
    } catch {
      toast.error("Generate periode gagal");
    } finally {
      setLoading(false);
    }
  }

  async function deletePeriod(id: string) {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus periode ini?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(`/api/periods/${id}`, {
        method: "DELETE",
      });

      toast.success("Periode berhasil dihapus");

      await loadPeriods();
    } catch {
      toast.error("Gagal menghapus periode");
    }
  }

  async function saveEdit(
    id: string,
    year: number,
    month: number
  ) {
    try {
      await fetch(`/api/periods/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          year,
          month,
          name: editName,
        }),
      });

      toast.success("Periode berhasil diperbarui");

      setEditingId("");

      await loadPeriods();
    } catch {
      toast.error("Gagal memperbarui periode");
    }
  }

  const filteredPeriods = useMemo(() => {
    return periods.filter((p) =>
      `${p.id} ${p.name} ${p.year}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [periods, search]);

  const totalPages = Math.ceil(
    filteredPeriods.length / PAGE_SIZE
  );

  const paginatedData = filteredPeriods.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-5xl font-bold text-slate-800">
          Manajemen Periode
        </h1>

        <p className="mt-2 text-slate-500">
          Kelola periode data Smart Revenue Dashboard
        </p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <div className="text-sm text-slate-500">
            Total Periode
          </div>

          <div className="text-2xl font-bold text-slate-800 mt-1">
            {periods.length}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <div className="text-sm text-slate-500">
            Tahun Terbaru
          </div>

          <div className="text-2xl font-bold text-slate-800 mt-1">
            {periods[0]?.year ?? "-"}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <div className="text-sm text-slate-500">
            Periode Terbaru
          </div>

          <div className="mt-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
              {periods[0]?.name ?? "-"}
            </span>
          </div>
        </div>
      </div>

      {/* FORM */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-wrap gap-3 items-center">
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="Tahun"
            className="w-56 border border-slate-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="number"
            min="1"
            max="12"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            placeholder="Bulan"
            className="w-56 border border-slate-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            onClick={createPeriod}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-lg font-medium transition"
          >
            <Plus size={18} />
            Tambah Periode
          </button>

          <button
            disabled={loading}
            onClick={generateYear}
            className="flex items-center gap-2 bg-green-700 hover:bg-green-800 disabled:bg-green-400 text-white px-5 py-2.5 rounded-lg font-medium transition"
          >
            <CalendarRange size={18} />

            {loading
              ? "Memproses..."
              : "Generate 1 Tahun"}
          </button>
        </div>
      </div>

      {/* TABEL */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* TOOLBAR */}
        <div className="p-5 border-b border-slate-200">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Cari periode..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full md:w-80 border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="text-sm text-slate-500">
              Total Data :
              <span className="ml-2 font-semibold text-slate-700">
                {filteredPeriods.length}
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="w-20 px-6 py-3 text-left font-semibold">
                  No
                </th>

                <th className="w-44 px-6 py-3 text-left font-semibold">
                  ID
                </th>

                <th className="w-32 px-6 py-3 text-left font-semibold">
                  Tahun
                </th>

                <th className="w-32 px-6 py-3 text-left font-semibold">
                  Bulan
                </th>

                <th className="px-6 py-3 text-left font-semibold">
                  Nama Periode
                </th>

                <th className="w-44 px-6 py-3 text-center font-semibold">
                  Aksi
                </th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((period, index) => (
                  <tr
                    key={period.id}
                    className={`border-b border-slate-100 hover:bg-blue-50 transition ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50/40"
                    }`}
                  >
                    <td className="px-6 py-4">
                      {(page - 1) * PAGE_SIZE +
                        index +
                        1}
                    </td>

                    <td className="px-6 py-4 font-medium">
                      {period.id}
                    </td>

                    <td className="px-6 py-4">
                      {period.year}
                    </td>

                    <td className="px-6 py-4">
                      {period.month}
                    </td>

                    <td className="px-6 py-4">
                      {editingId === period.id ? (
                        <input
                          value={editName}
                          onChange={(e) =>
                            setEditName(
                              e.target.value
                            )
                          }
                          className="w-full border border-slate-300 rounded-md px-3 py-2"
                        />
                      ) : (
                        period.name
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        {editingId === period.id ? (
                          <button
                            onClick={() =>
                              saveEdit(
                                period.id,
                                period.year,
                                period.month
                              )
                            }
                            className="bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-md text-sm text-white"
                          >
                            Simpan
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingId(period.id);
                              setEditName(period.name);
                            }}
                            className="bg-amber-500 hover:bg-amber-600 px-3 py-1.5 rounded-md text-sm text-white"
                          >
                            Edit
                          </button>
                        )}

                        <button
                          onClick={() =>
                            deletePeriod(
                              period.id
                            )
                          }
                          className="bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-md text-sm text-white"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-12 text-slate-400"
                  >
                    Belum ada data periode
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200">
            <button
              disabled={page === 1}
              onClick={() =>
                setPage(page - 1)
              }
              className="px-4 py-2 border border-slate-300 rounded-lg disabled:opacity-50"
            >
              Sebelumnya
            </button>

            <span className="text-sm text-slate-500">
              Halaman {page} dari {totalPages}
            </span>

            <button
              disabled={
                page === totalPages
              }
              onClick={() =>
                setPage(page + 1)
              }
              className="px-4 py-2 border border-slate-300 rounded-lg disabled:opacity-50"
            >
              Berikutnya
            </button>
          </div>
        )}
      </div>
    </div>
  );
}