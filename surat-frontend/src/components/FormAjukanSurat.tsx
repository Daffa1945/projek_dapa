import { useState } from "react";
import { api } from "../lib/axios";

type Props = { onSuccess: () => void };

type Jenis = "ska" | "beasiswa" | "izin_penelitian";

const JENIS_OPTIONS: { value: Jenis; label: string }[] = [
  { value: "ska", label: "Surat Keterangan Aktif" },
  { value: "beasiswa", label: "Surat Keterangan Beasiswa" },
  { value: "izin_penelitian", label: "Surat Izin Penelitian" },
];

export default function FormAjukanSurat({ onSuccess }: Props) {
  const [jenis, setJenis] = useState<Jenis | "">("");
  const [keperluan, setKeperluan] = useState("");
  const [instansi, setInstansi] = useState(""); // untuk beasiswa / penelitian
  const [topik, setTopik] = useState("");       // untuk penelitian
  const [loading, setLoading] = useState(false);
  const canSubmit =
    !!jenis &&
    (jenis === "ska"
      ? !!keperluan
      : jenis === "beasiswa"
      ? !!keperluan && !!instansi
      : !!keperluan && !!instansi && !!topik);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    try {
      // Sesuaikan endpoint sesuai backend-mu
      await api.post("/api/surat/requests", {
        jenis,
        keperluan,
        instansi: instansi || null,
        topik: topik || null,
      });
      onSuccess();
    } catch (err) {
      console.error(err);
      alert("Gagal mengajukan surat. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <Row label="Jenis Surat" required>
        <select
          value={jenis}
          onChange={(e) => setJenis(e.target.value as Jenis)}
          className="w-full text-center border border-blue-r rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">-- Pilih --</option>
          {JENIS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </Row>

      <Row label="Keperluan" required>
        <input
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          placeholder="Mis. pengajuan KIP, administrasi instansi, dsb."
          className="w-full border border-blue-r rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </Row>

      {(jenis === "beasiswa" || jenis === "izin_penelitian") && (
        <Row label="Instansi / Tujuan" required>
          <input
            value={instansi}
            onChange={(e) => setInstansi(e.target.value)}
            placeholder="Nama instansi/tujuan"
            className="w-full border border-blue-600 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </Row>
      )}

      {jenis === "izin_penelitian" && (
        <Row label="Topik Penelitian" required>
          <input
            value={topik}
            onChange={(e) => setTopik(e.target.value)}
            placeholder="Judul/topik penelitian"
            className="w-full border border-blue-r rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </Row>
      )}

      {/* Actions */}
      <div className="pt-2 flex items-center justify-end gap-2">
        <button
          type="submit"
          disabled={!canSubmit || loading}
          className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-800
                     hover:from-blue-700 hover:to-blue-900 text-white px-4 py-2 text-sm font-semibold
                     disabled:opacity-60 transition"
        >
          {loading ? "Mengajukan..." : "Ajukan Surat"}
        </button>
      </div>
    </form>
  );
}

/* ---------- Row helper: label kiri, input kanan ---------- */
function Row({
  label,
  children,
  required = false,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4 py-2">
      <label className="sm:col-span-12 text-sm text-slate-600 ">
        {label} {required && <span className="text-rose-600">*</span>}
      </label>
      <div className="sm:col-span-12">{children}</div>
    </div>
  );
}
