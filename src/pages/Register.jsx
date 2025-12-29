import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    countrycode: "",
    whatsapp: "",
    level: "Beginner",
    goal: "Data Science / ML",
    timezone: "IST",
    batchDate: "2026-01-19",
    notes: "",
  });

  function onChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    const WEB_APP_URL = import.meta.env.VITE_DI_WEB_APP_URL;
    const API_KEY = import.meta.env.VITE_DI_API_KEY;

    try {
      const payload = { ...form, apiKey: API_KEY };

      const res = await fetch(WEB_APP_URL, {
        method: "POST",
        headers: {
          // ✅ text/plain avoids CORS preflight
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      if (!res.ok) {
        console.error(text);
        alert("Registration failed. Please try again.");
        return;
      }

      // Optional: verify response
      // const json = JSON.parse(text);

      nav("/thank-you");
    } catch (err) {
      console.error(err);
      alert("Network error. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-sm font-semibold">
            ← Back
          </Link>
          <div className="text-sm text-slate-300">DataInsights Academy</div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">Register</h1>
        <p className="mt-2 text-slate-300">
          Python Foundations for Data & ML • Weekdays • IST 9:00–10:30 PM / EST
          10:30 AM–12:00 PM • ₹8,000
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Full Name"
              name="name"
              value={form.name}
              onChange={onChange}
              required
            />
            <Field
              label="Email"
              name="email"
              value={form.email}
              onChange={onChange}
              type="email"
              required
            />
            <div>
              <label className="text-sm text-slate-300">WhatsApp</label>

              <div className="mt-2 flex gap-2">
                <select
                  name="countryCode"
                  value={form.countryCode}
                  onChange={onChange}
                  className="w-36 rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm outline-none focus:border-white/20"
                >
                  <option value="+91">🇮🇳 +91</option>
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                  <option value="+61">🇦🇺 +61</option>
                  <option value="+971">🇦🇪 +971</option>
                  <option value="+65">🇸🇬 +65</option>
                </select>

                <input
                  name="whatsappNumber"
                  value={form.whatsappNumber}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/\D/g, "");
                    setForm((p) => ({ ...p, whatsappNumber: digitsOnly }));
                  }}
                  placeholder="Phone number"
                  className="flex-1 rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm outline-none focus:border-white/20"
                  required
                />
              </div>

              <p className="mt-1 text-xs text-slate-400">
                We’ll contact you on WhatsApp with next steps.
              </p>
            </div>

            <Select
              label="Current Level"
              name="level"
              value={form.level}
              onChange={onChange}
              options={["Beginner", "Intermediate", "Advanced"]}
            />
            <Select
              label="Goal"
              name="goal"
              value={form.goal}
              onChange={onChange}
              options={[
                "Data Science / ML",
                "Data Analyst",
                "Career Switch",
                "Interview Prep",
              ]}
            />
            <Select
              label="Timezone"
              name="timezone"
              value={form.timezone}
              onChange={onChange}
              options={["IST", "EST"]}
            />
            <Select
              label="Batch Date"
              name="batchDate"
              value={form.batchDate}
              onChange={onChange}
              options={["2026-01-19"]}
            />
            {/* <div>
              <label className="text-sm text-slate-300">Batch Date</label>
              <select
                name="batchDate" // ✅ must be exactly batchDate
                value={form.batchDate} // ✅ must bind to form.batchDate
                onChange={onChange} // ✅ must use your generic handler
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm outline-none focus:border-white/20"
              >
                <option value="2026-01-19">
                  Jan 19, 2026 (Weekdays • IST/EST)
                </option>
                <option value="2026-02-26">
                  Feb 26, 2026 (Weekdays • IST/EST)
                </option>
              </select>
            </div> */}
          </div>

          <div className="mt-4">
            <label className="text-sm text-slate-300">
              Questions / Notes (optional)
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={onChange}
              rows={4}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm outline-none focus:border-white/20"
              placeholder="Any questions about the course?"
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-200"
          >
            Submit Registration
          </button>

          <p className="mt-3 text-xs text-slate-400">
            V1 note: Payment + confirmation will be shared via WhatsApp/email
            after registration.
          </p>
        </form>
      </main>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="text-sm text-slate-300">{label}</label>
      <input
        {...props}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm outline-none focus:border-white/20"
      />
    </div>
  );
}

function Select({ label, options, ...props }) {
  return (
    <div>
      <label className="text-sm text-slate-300">{label}</label>
      <select
        {...props}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm outline-none focus:border-white/20"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
