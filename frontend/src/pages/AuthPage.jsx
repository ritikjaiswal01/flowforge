import { ArrowRight, KeyRound, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import BrandMark from "../components/BrandMark";
import { useAuth } from "../context/AuthContext";

const AuthPage = () => {
  const { isAuthenticated, login, sendSignupOtp, verifySignupOtp, authLoading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [signupStep, setSignupStep] = useState("details");
  const [form, setForm] = useState({
    name: "",
    email: "admin@flowforge.dev",
    password: "password123",
    role: "Admin",
    otp: ""
  });

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSignupStep("details");
    setError("");
    setNotice("");
  };

  const validate = () => {
    if (mode === "signup" && !form.name.trim()) return "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Enter a valid email address";
    if (form.password.length < 6) return "Password must be at least 6 characters";
    if (mode === "signup" && signupStep === "otp" && !/^\d{6}$/.test(form.otp)) return "Enter the 6 digit OTP";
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
    setNotice("");
    try {
      if (mode === "signup") {
        if (signupStep === "details") {
          const data = await sendSignupOtp(form);
          setSignupStep("otp");
          setNotice(data.devOtp ? `Development OTP: ${data.devOtp}` : "OTP sent to your email. Please verify it.");
          return;
        }
        await verifySignupOtp(form);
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
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(20,184,166,0.34),transparent_26%),radial-gradient(circle_at_76%_68%,rgba(249,115,99,0.26),transparent_24%),linear-gradient(135deg,#111c21,#172026_44%,#1f2a2e)]" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:44px_44px] opacity-70" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="mb-8 inline-flex rounded-xl bg-white px-4 py-3 text-ink shadow-glow">
                <BrandMark />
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
                <div key={label} className="rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15">
                  <p className="text-2xl font-bold">0{label.length % 3 + 1}</p>
                  <p className="mt-1 text-sm text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid place-items-center px-4 py-10">
          <form className="w-full max-w-md rounded-lg border border-black/5 bg-white p-6 shadow-soft" onSubmit={handleSubmit}>
            <div className="mb-6 flex lg:hidden">
              <BrandMark />
            </div>
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Welcome</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                {mode === "login" ? "Sign in to FlowForge" : signupStep === "otp" ? "Verify your email" : "Create your workspace"}
              </h2>
            </div>

            <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
              <button type="button" className={`toggle ${mode === "login" ? "toggle-active" : ""}`} onClick={() => switchMode("login")}>
                Login
              </button>
              <button type="button" className={`toggle ${mode === "signup" ? "toggle-active" : ""}`} onClick={() => switchMode("signup")}>
                Signup
              </button>
            </div>

            <div className="space-y-4">
              {signupStep === "otp" && mode === "signup" ? (
                <>
                  <p className="rounded-lg bg-teal-50 px-4 py-3 text-sm font-semibold text-forge">
                    Enter the OTP sent to {form.email}.
                  </p>
                  <Input icon={KeyRound} name="otp" inputMode="numeric" maxLength="6" placeholder="6 digit OTP" value={form.otp} onChange={handleChange} />
                  <button
                    className="text-sm font-bold text-forge"
                    type="button"
                    onClick={() => {
                      setSignupStep("details");
                      setForm((current) => ({ ...current, otp: "" }));
                      setNotice("");
                    }}
                  >
                    Change signup details
                  </button>
                </>
              ) : (
                <>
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
                </>
              )}
            </div>

            {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
            {notice && <p className="mt-4 rounded-lg bg-teal-50 px-4 py-3 text-sm font-semibold text-forge">{notice}</p>}

            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60" disabled={authLoading}>
              {authLoading ? "Working..." : mode === "login" ? "Login" : signupStep === "otp" ? "Verify OTP" : "Send OTP"}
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
