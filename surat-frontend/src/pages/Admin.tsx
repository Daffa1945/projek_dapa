import Topbar from "../components/Topbar";
import { FileText, Clock, Ban } from "lucide-react";

export default function Admin() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <>
      <Topbar title="Dashboard Admin" user={user} />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <KpiCard
            title="Total Surat"
            value="128"
            icon={<FileText className="h-5 w-5" />}
            gradient="from-blue-600 to-blue-800"
          />
          <KpiCard
            title="Menunggu Verifikasi"
            value="14"
            icon={<Clock className="h-5 w-5" />}
            gradient="from-amber-500 to-amber-600"
          />
          <KpiCard
            title="Ditolak"
            value="3"
            icon={<Ban className="h-5 w-5" />}
            gradient="from-rose-500 to-rose-600"
          />
        </section>

        {/* Table */}
        <section className="mt-6 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-base sm:text-lg font-semibold text-slate-800">
              Permohonan Terbaru
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">Update terakhir barusan</p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <Th>#</Th>
                  <Th>Mahasiswa</Th>
                  <Th>Jenis Surat</Th>
                  <Th>Status</Th>
                  <Th>Tanggal</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <Tr>
                  <Td>1</Td>
                  <Td>Raka Rahadian</Td>
                  <Td>Surat Aktif Kuliah</Td>
                  <Td><Badge color="amber">Menunggu</Badge></Td>
                  <Td>04 Sep 2025</Td>
                </Tr>
                <Tr>
                  <Td>2</Td>
                  <Td>Nadia Putri</Td>
                  <Td>Surat Cuti</Td>
                  <Td><Badge color="green">Disetujui</Badge></Td>
                  <Td>03 Sep 2025</Td>
                </Tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}

/* ---------- sub components ---------- */

function KpiCard({
  title,
  value,
  icon,
  gradient,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  gradient: string; // ex: 'from-blue-600 to-blue-800'
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-slate-500 text-sm font-medium">{title}</div>
          <div className="text-3xl font-extrabold text-slate-800 mt-1">{value}</div>
        </div>
        <div className={`p-3 rounded-xl text-white bg-gradient-to-br ${gradient}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="text-left font-semibold px-5 py-3 whitespace-nowrap">
      {children}
    </th>
  );
}

function Tr({ children }: { children: React.ReactNode }) {
  return <tr className="hover:bg-slate-50/80 transition">{children}</tr>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-5 py-3 whitespace-nowrap text-slate-700">{children}</td>;
}

function Badge({ color, children }: { color: "amber" | "green" | "rose"; children: React.ReactNode }) {
  const map = {
    amber: "bg-amber-100 text-amber-700 ring-amber-200",
    green: "bg-emerald-100 text-emerald-700 ring-emerald-200",
    rose: "bg-rose-100 text-rose-700 ring-rose-200",
  } as const;
  const cls = map[color] || map.amber;
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ${cls}`}>
      {children}
    </span>
  );
}
