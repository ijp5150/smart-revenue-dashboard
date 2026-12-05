import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen">
      <div className="p-6 border-b border-slate-700">
        <h1 className="font-bold text-xl">
          Smart Revenue Dashboard
        </h1>
      </div>

     <nav className="p-4">

  <div className="mb-6">
    <p className="text-xs text-slate-400 uppercase mb-2">
      Operasional
    </p>

    <div className="space-y-2">
      <Link
        href="/admin"
        className="block p-3 rounded hover:bg-slate-800"
      >
        Dashboard
      </Link>

      <Link
        href="/admin/periods"
        className="block p-3 rounded hover:bg-slate-800"
      >
        Periode
      </Link>

      <Link
        href="/admin/uploads"
        className="block p-3 rounded hover:bg-slate-800"
      >
        Upload Data
      </Link>
    </div>
  </div>

  <div className="mb-6">
    <p className="text-xs text-slate-400 uppercase mb-2">
      Analisis
    </p>

    <div className="space-y-2">
      <Link
        href="/admin/analytics"
        className="block p-3 rounded hover:bg-slate-800"
      >
        Analytics
      </Link>
    </div>
  </div>

  <div>
    <p className="text-xs text-slate-400 uppercase mb-2">
      Sistem
    </p>

    <div className="space-y-2">
      <Link
        href="/admin/settings"
        className="block p-3 rounded hover:bg-slate-800"
      >
        Pengaturan
      </Link>
    </div>
  </div>

</nav>

    </aside>
  );
}