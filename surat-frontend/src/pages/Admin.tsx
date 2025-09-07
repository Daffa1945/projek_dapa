import React from "react";
import Topbar from "../components/Topbar";

export default function Admin() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <>
      <Topbar title="Dashboard Admin" user={user} />
      <div className="container my-4">
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="fw-semibold text-secondary">Total Surat</div>
                <div className="display-6">128</div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="fw-semibold text-secondary">Menunggu Verifikasi</div>
                <div className="display-6">14</div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="fw-semibold text-secondary">Ditolak</div>
                <div className="display-6">3</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card shadow-sm mt-4">
          <div className="card-body">
            <h5 className="card-title mb-3">Permohonan Terbaru</h5>
            <div className="table-responsive">
              <table className="table table-sm align-middle">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Mahasiswa</th>
                    <th>Jenis Surat</th>
                    <th>Status</th>
                    <th>Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Raka Rahadian</td>
                    <td>Surat Aktif Kuliah</td>
                    <td><span className="badge text-bg-warning">Menunggu</span></td>
                    <td>04 Sep 2025</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Nadia Putri</td>
                    <td>Surat Cuti</td>
                    <td><span className="badge text-bg-success">Disetujui</span></td>
                    <td>03 Sep 2025</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
