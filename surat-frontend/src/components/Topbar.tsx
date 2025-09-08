import { api } from "../lib/axios";
import { LogOut } from "lucide-react";
import logo from "../assets/itb-logo.png"; // pastikan file ini ada

type User = { name?: string; email?: string; role?: string };
type Props = { title?: string; user?: User | null };

export default function Topbar({
  title = "Sistem Surat Mahasiswa",
  user,
}: Props) {
  const handleLogout = async () => {
    try {
      // route backend kita di routes/api.php -> /api/logout
      await api.post("/api/logout");
    } catch {
      // abaikan error; tetap local logout
    } finally {
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
  };

  return (
    <header className="w-full bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: Logo + title */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo ITB"
            className="w-8 h-8 rounded-full ring-1 ring-white/30"
          />
          <h1 className="text-base sm:text-lg font-bold tracking-tight">
            {title}
          </h1>
        </div>

        {/* Right: user info + logout */}
        <div className="flex items-center gap-3">
          {user && (
            <div className="hidden sm:block text-right">
              <div className="text-sm font-semibold leading-tight">
                {user.name ?? "Pengguna"}
              </div>
              <div className="text-[11px] text-blue-100 leading-tight">
                {user.email}
              </div>
            </div>
          )}

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20
                       px-3 py-2 text-sm font-medium transition"
            title="Keluar"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
