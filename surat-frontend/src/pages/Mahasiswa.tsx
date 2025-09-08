import React, { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import { fetchMyRequests } from "../services/surat";
import FormAjukanSurat from "../components/FormAjukanSurat";
import { Plus, X } from "lucide-react";

type Item = {
  id: number | string;
  type?: { name?: string };
  status: string;
  no_surat?: string | null;
  created_at: string;
};

export default function Mahasiswa() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchMyRequests();
      setItems(data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  // Tutup modal dengan ESC
  useEffect(() => {
    if (!showForm) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setShowForm(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showForm]);

  return (
    <>
      <Topbar title="Dashboard Mahasiswa" user={user} />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Header actions */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-800">Pengajuan Surat Saya</h2>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800
                       hover:from-blue-700 hover:to-blue-900 text-white px-4 py-2 text-sm font-semibold transition"
          >
            <Plus className="h-4 w-4" />
            Ajukan Surat
          </button>
        </div>

        {/* Card tabel */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <p className="text-sm text-slate-600">
              Riwayat pengajuan terbaru Anda.
            </p>
          </div>

          {/* Loading skeleton */}
          {loading ? (
            <div className="p-5 space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-10 bg-slate-100 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <EmptyState onNew={() => setShowForm(true)} />
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <Th>#</Th>
                    <Th>Jenis</Th>
                    <Th>Status</Th>
                    <Th>No. Surat</Th>
                    <Th>Diajukan</Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((it, i) => (
                    <Tr key={it.id}>
                      <Td>{i + 1}</Td>
                      <Td className="font-medium text-slate-800">{it.type?.name ?? "-"}</Td>
                      <Td><StatusBadge status={it.status} /></Td>
                      <Td>{it.no_surat ?? "-"}</Td>
                      <Td className="text-slate-600">
                        {new Date(it.created_at).toLocaleString()}
                      </Td>
                    </Tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Modal Ajukan Surat */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowForm(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white shadow-xl border border-slate-100 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="text-base sm:text-lg font-semibold text-slate-800">Ajukan Surat</h3>
              <button
                onClick={() => setShowForm(false)}
                className="p-2 rounded-lg hover:bg-slate-100 transition"
                aria-label="Tutup"
              >
                <X className="h-5 w-5 text-slate-600" />
              </button>
            </div>

            <div className="px-5 py-4">
              <FormAjukanSurat
                onSuccess={async () => {
                  setShowForm(false);
                  await load();
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- Sub components (Tailwind) ---------- */

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="text-left font-semibold px-5 py-3 whitespace-nowrap">{children}</th>
  );
}

function Tr({ children }: { children: React.ReactNode }) {
  return <tr className="hover:bg-slate-50/70 transition">{children}</tr>;
}

function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <td className={`px-5 py-3 whitespace-nowrap text-slate-700 ${className}`}>
      {children}
    </td>
  );
}

function StatusBadge({ status }: { status: string }) {
  const key = (status || "").toLowerCase();
  const map: Record<string, string> = {
    diajukan: "bg-amber-100 text-amber-700 ring-amber-200",
    ditolak_admin: "bg-rose-100 text-rose-700 ring-rose-200",
    disetujui_admin: "bg-blue-100 text-blue-700 ring-blue-200",
    ditolak_kasubag: "bg-rose-100 text-rose-700 ring-rose-200",
    disetujui_kasubag: "bg-cyan-100 text-cyan-700 ring-cyan-200",
    ditolak_kaprodi: "bg-rose-100 text-rose-700 ring-rose-200",
    disetujui_kaprodi: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  };
  const cls = map[key] || "bg-slate-100 text-slate-700 ring-slate-200";
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ${cls}`}>
      {status.replaceAll("_", " ")}
    </span>
  );
}

function EmptyState({ onNew }: { onNew: () => void }) {
  return (
    <div className="px-5 py-12 text-center">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
        <Plus className="h-6 w-6 text-slate-400" />
      </div>
      <h4 className="mt-4 text-base font-semibold text-slate-800">Belum ada pengajuan</h4>
      <p className="mt-1 text-sm text-slate-500">
        Ajukan surat pertama Anda sekarang.
      </p>
      <button
        onClick={onNew}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800
                 hover:from-blue-700 hover:to-blue-900 text-white px-4 py-2 text-sm font-semibold transition"
      >
        <Plus className="h-4 w-4" />
        Ajukan Surat
      </button>
    </div>
  );
}
