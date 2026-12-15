// File: src/app/dashboard/profile/page.tsx
// Fitur 2 - Halaman Profil Terproteksi: hanya dapat dibuka setelah login.
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logoutAction } from "@/actions/auth";

export const metadata = {
  title: "Profil Pengguna",
};

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");
  if (!sessionCookie) redirect("/login");

  const userData = JSON.parse(sessionCookie.value);
  const initial = String(userData.name ?? "?").trim().charAt(0).toUpperCase() || "?";

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
          <div>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-2">
              PROFIL PENGGUNA TERPROTEKSI
            </span>
            <h1 className="text-2xl font-bold text-slate-800">Profil Saya</h1>
            <p className="text-sm text-slate-500 mt-1">
              Data dibaca langsung dari cookie <code>praktikum_session</code>.
            </p>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              Keluar (Logout)
            </button>
          </form>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-blue-600 text-white grid place-items-center text-xl font-bold">
            {initial}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">{userData.name}</h2>
            <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full">
              {userData.role}
            </span>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg overflow-hidden text-sm text-slate-700">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-5 py-3 bg-slate-50 border-b border-slate-200">
            <span className="font-semibold text-slate-500 uppercase text-xs">Nama Lengkap</span>
            <span className="sm:col-span-2 font-semibold text-slate-800">{userData.name}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-5 py-3 bg-white border-b border-slate-200">
            <span className="font-semibold text-slate-500 uppercase text-xs">NIM</span>
            <span className="sm:col-span-2 font-semibold text-slate-800">
              {userData.nim || "Belum diisi"}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-5 py-3 bg-slate-50 border-b border-slate-200">
            <span className="font-semibold text-slate-500 uppercase text-xs">Email</span>
            <span className="sm:col-span-2 font-semibold text-slate-800">{userData.email}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-5 py-3 bg-white">
            <span className="font-semibold text-slate-500 uppercase text-xs">Hak Akses</span>
            <span className="sm:col-span-2 font-semibold text-slate-800">{userData.role}</span>
          </div>
        </div>

        <div className="mt-6">
          <Link
            href="/dashboard"
            className="inline-block bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold px-4 py-2 rounded-lg"
          >
            &larr; Kembali ke Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
