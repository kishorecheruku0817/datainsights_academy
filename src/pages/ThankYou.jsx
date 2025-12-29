import { Link } from "react-router-dom";

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
        <div className="mb-6 h-14 w-14 rounded-2xl bg-emerald-500/20 ring-1 ring-emerald-500/30" />
        <h1 className="text-3xl font-bold">Registration received ✅</h1>
        <p className="mt-3 text-slate-300">
          Thanks! We’ll contact you shortly via WhatsApp and email with next
          steps.
        </p>

        <div className="mt-8 flex gap-3">
          <Link
            to="/"
            className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/10"
          >
            Back to Home
          </Link>
          <Link
            to="/register"
            className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-200"
          >
            Register another
          </Link>
        </div>
      </main>
    </div>
  );
}
