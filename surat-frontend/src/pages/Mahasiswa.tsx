import React, { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import { fetchMyRequests } from "../services/surat";
import FormAjukanSurat from "../components/FormAjukanSurat";

export default function Mahasiswa() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [items, setItems] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);

  const load = async () => setItems(await fetchMyRequests());
  useEffect(() => { load(); }, []);

  // Tutup modal dengan ESC
  useEffect(() => {
    if (!showForm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowForm(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showForm]);

  const badge = (s: string) => {
    const map: any = {
      diajukan: "warning",
      ditolak_admin: "danger", disetujui_admin: "primary",
      ditolak_kasubag: "danger", disetujui_kasubag: "info",
      ditolak_kaprodi: "danger", disetujui_kaprodi: "success",
    };
    return (
      <span className={`badge text-bg-${map[s] || "secondary"}`}>
        {s.replaceAll("_", " ")}
      </span>
    );
  };

  return (
    <>
      <Topbar title="Dashboard Mahasiswa" user={user} />

      <div className="container my-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="m-0">Pengajuan Surat Saya</h5>
          <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
            Ajukan Surat
          </button>
        </div>

        <div className="card shadow-sm">
          <div className="card-body">
            {items.length === 0 ? (
              <div className="text-muted">Belum ada pengajuan.</div>
            ) : (
              <div className="table-responsive">
                <table className="table table-sm align-middle">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Jenis</th>
                      <th>Status</th>
                      <th>No. Surat</th>
                      <th>Diajukan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((it: any, i: number) => (
                      <tr key={it.id}>
                        <td>{i + 1}</td>
                        <td>{it.type?.name}</td>
                        <td>{badge(it.status)}</td>
                        <td>{it.no_surat ?? "-"}</td>
                        <td>{new Date(it.created_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Modal custom */}
        {showForm && (
          <div
            className="modal-overlay d-flex align-items-center justify-content-center"
            onClick={() => setShowForm(false)}
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-card bg-white" onClick={(e) => e.stopPropagation()}>
              <div className="d-flex align-items-center justify-content-between px-4 py-3 border-bottom">
                <h5 className="m-0">Ajukan Surat</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setShowForm(false)}
                />
              </div>

              <div className="p-4">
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
      </div>
    </>
  );
}
