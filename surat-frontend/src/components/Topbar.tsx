import React from "react";
import { api } from "../lib/axios";

type Props = { title?: string; user?: { name: string; email: string; role: string } };

export default function Topbar({ title = "Sistem Surat Mahasiswa", user }: Props) {
  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (_) {}
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <header className="py-3 mb-4 border-bottom" style={{ background: "#0B5ED7" /* ITB-ish blue */ }}>
      <div className="container d-flex flex-wrap justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <img src="/itb-logo.png" alt="ITB" width={36} height={36} />
          <h5 className="m-0 text-white">{title}</h5>
        </div>
        <div className="d-flex align-items-center gap-3">
          {user && (
            <div className="text-end text-white small">
              <div className="fw-semibold">{user.name}</div>
              <div className="opacity-75">{user.email}</div>
            </div>
          )}
          <button className="btn btn-light btn-sm" onClick={handleLogout}>
            Keluar
          </button>
        </div>
      </div>
    </header>
  );
}
