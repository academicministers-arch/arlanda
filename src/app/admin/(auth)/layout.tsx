import { AdminBrand } from "@/components/admin/Shell";

export const metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-dark flex min-h-dvh flex-col items-center justify-center bg-gradient-to-br from-clay-700 via-clay-500 to-clay-300 px-4 py-10">
      <div className="mb-6 rounded-2xl bg-[#2a1e18] px-5 py-3 shadow-2xl"><AdminBrand /></div>
      <main id="main" className="card w-full max-w-md p-7">{children}</main>
      <p className="mt-6 text-xs font-medium text-forest-900">Authorised staff only. Activity is protected and monitored.</p>
    </div>
  );
}