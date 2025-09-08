import { useState } from "react";
import { api, getCsrf } from "../lib/axios";
import logo from "../assets/itb-logo.png"; // pastikan logo ada di src/assets/itb-logo.png

export default function Login() {
  const [email, setEmail] = useState("admin@kampus.test");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      await getCsrf();
      const { data } = await api.post("/login", { email, password });
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href =
        data.user.role === "admin" ? "/admin" : "/mahasiswa";
    } catch (error: any) {
      setErr(error?.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 p-4">
      <form
        onSubmit={submit}
        className="bg-white w-full max-w-sm rounded-2xl p-8 shadow-2xl space-y-6"
      >
        {/* Logo */}
        <div className="flex flex-col items-center space-y-3">
          <img src={logo} alt="Logo ITB" className="w-20 h-20" />
          <h1 className="text-xl font-extrabold text-blue-900 text-center">
            Sistem Surat Mahasiswa
          </h1>
          <p className="text-sm text-gray-500 text-center">
            Institut Teknologi Bandung
          </p>
        </div>

        {/* Error message */}
        {err && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 p-2 rounded-lg">
            {err}
          </div>
        )}

        {/* Input Email */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@kampus.ac.id"
            autoComplete="email"
          />
        </div>

        {/* Input Password */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Kata Sandi</label>
          <input
            type="password"
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </div>

        {/* Submit button */}
        <button
          disabled={loading}
          className="w-full rounded-lg py-2 font-semibold text-white disabled:opacity-60
                     bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 transition"
        >
          {loading ? "Masuk..." : "Masuk"}
        </button>

        <p className="text-xs text-gray-500 text-center">
          Gunakan akun: <b>admin@kampus.test</b> / <b>password123</b> atau{" "}
          <b>mhs@kampus.test</b> / <b>password123</b>
        </p>
      </form>
    </div>
  );
}
