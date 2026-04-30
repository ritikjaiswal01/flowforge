import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AuthPage = () => {
  const { isAuthenticated, login, signup, authLoading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "admin@flowforge.dev",
    password: "password123",
    role: "Admin"
  });

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const validate = () => {
    if (mode === "signup" && !form.name.trim()) return "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Enter a valid email address";
    if (form.password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    try {
      if (mode === "signup") {
        await signup(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="min-h-screen bg-[#f6f8f5] text-ink">
      <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        <section className="relative hidden overflow-hidden bg-ink p-10 text-white lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.28),transparent_28%),radial-gradient(circle_at_80%_60%,rgba(249,115,99,0.22),transparent_26%)]" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="mb-8 inline-flex rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-teal-100">
                FlowForge Smart Work Intelligence Dashboard
              </div>
              <h1 className="max-w-2xl text-6xl font-bold leading-[1.02] tracking-tight">
                Turn team work into operational intelligence.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Spot overdue risk, measure delivery quality, and move work across the board without losing the signal.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {["Smart Priority", "Score", "Heatmap"].map((label) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-bold">0{label.length % 3 + 1}</p>
                  <p className="mt-1 text-sm text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid place-items-center px-4 py-10">
          <form className="w-full max-w-md rounded-lg border border-black/5 bg-white p-6 shadow-soft" onSubmit={handleSubmit}>
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Welcome</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                {mode === "login" ? "Sign in to FlowForge" : "Create your workspace"}
              </h2>
            </div>

            <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
              <button type="button" className={`toggle ${mode === "login" ? "toggle-active" : ""}`} onClick={() => setMode("login")}>
                Login
              </button>
              <button type="button" className={`toggle ${mode === "signup" ? "toggle-active" : ""}`} onClick={() => setMode("signup")}>
                Signup
              </button>
            </div>

            <div className="space-y-4">
              {mode === "signup" && (
                <Input icon={UserRound} name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
              )}
              <Input icon={Mail} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
              <Input
                icon={LockKeyhole}
                name="password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
              />
              {mode === "signup" && (
                <select className="input" name="role" value={form.role} onChange={handleChange}>
                  <option>Admin</option>
                  <option>Member</option>
                </select>
              )}
            </div>

            {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}

            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60" disabled={authLoading}>
              {authLoading ? "Working..." : mode === "login" ? "Login" : "Create account"}
              <ArrowRight size={18} />
            </button>

            <p className="mt-5 text-sm text-slate-500">
              Demo seed credentials: <span className="font-semibold text-ink">admin@flowforge.dev</span> / password123
            </p>
          </form>
        </section>
      </div>
    </main>
  );
};

const Input = ({ icon: Icon, ...props }) => (
  <label className="relative block">
    <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
    <input className="input pl-10" {...props} />
  </label>
);

export default AuthPage;
