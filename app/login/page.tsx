import { LoginPageContent } from "@/components/LoginPageContent";

export const metadata = {
  title: "Giriş | Müşteri Talep Sistemi",
  description: "Hesabınıza giriş yapın",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-slate-100 to-slate-200 px-4 py-8 dark:from-slate-900 dark:to-slate-800">
      <main className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl dark:border-slate-700 dark:bg-slate-800/95">
        <LoginPageContent />
      </main>
    </div>
  );
}
