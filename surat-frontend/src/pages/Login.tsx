import { useState } from "react";
import { api, getCsrf } from "../lib/axios";
import logo from "../assets/itb-logo.png";

export default function Login() {
  const [email, setEmail] = useState("admin@kampus.test");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // helper: kirim login sekali
  const doLogin = async () => {
    await getCsrf(); // pastikan XSRF cookie ada
    const { data } = await api.post("/login", { email, password });
    localStorage.setItem("user", JSON.stringify(data.user));
    window.location.href = data.user.role === "admin" ? "/admin" : "/mahasiswa";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); // cegah submit default ke 5173
    setErr(null);
    setLoading(true);
    try {
      await doLogin();
    } catch (error: any) {
      // Jika CSRF mismatch (419), coba ambil cookie lagi & retry sekali
      const status = error?.response?.status;
      if (status === 419) {
        try {
          await getCsrf();
          await doLogin();
          return;
        } catch (e2: any) {
          const msg =
            e2?.response?.data?.message ||
            e2?.response?.data?.errors?.email?.[0] ||
            "CSRF token mismatch. Coba muat ulang halaman.";
          setErr(msg);
        }
      } else {
        const msg =
          error?.response?.data?.message ||
          error?.response?.data?.errors?.email?.[0] ||
          "Login gagal";
        setErr(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-3"
      style={{
        background:
          "linear-gradient(135deg, #0d47a1 0%, #1976d2 40%, #42a5f5 100%)",
      }}
    >
      <div className="container" style={{ maxWidth: 420 }}>
        <div className="card shadow-lg border-0">
          <div className="card-body p-4 p-md-5">
            <div className="text-center mb-3">
              <img
                src={logo}
                alt="Logo ITB"
                className="img-fluid"
                style={{ width: 84, height: 84 }}
              />
            </div>

            <h1 className="h4 fw-bold text-center text-primary mb-1">
              Sistem Surat Mahasiswa
            </h1>
            <p className="text-center text-muted mb-4">
              Institut Teknologi Bandung
            </p>

            {err && (
              <div className="alert alert-danger py-2" role="alert">
                {err}
              </div>
            )}

            <form onSubmit={submit} noValidate>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@kampus.ac.id"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">Kata Sandi</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
              </div>

              <button className="btn btn-primary w-100" type="submit" disabled={loading}>
                {loading ? "Masuk..." : "Masuk"}
              </button>
            </form>

            <p className="text-center text-muted small mt-3 mb-0">
              Coba: <b>admin@kampus.test</b> / <b>password123</b> atau{" "}
              <b>mhs@kampus.test</b> / <b>password123</b>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
