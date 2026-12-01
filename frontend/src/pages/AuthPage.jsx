import { useState } from "react";
import { ArrowRight, Flower2, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { signIn } from "../features/auth/authSlice";

export default function AuthPage({ mode }) {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const isRegister = mode === "register";
  async function submit(event) {
    event.preventDefault();
    await dispatch(signIn({ ...form, mode: isRegister ? "register" : "login" }));
  }
  return <main className="auth-page"><div className="auth-decoration decor-one" /><div className="auth-decoration decor-two" />
    <section className="auth-card"><div className="brand-mark"><Flower2 size={22} /></div><p className="eyebrow">YOUR ROUTINE, REIMAGINED</p><h1>{isRegister ? "Start a new rhythm" : "Welcome back"}</h1>
      <p className="muted auth-copy">{isRegister ? "Create your account and make space for the habits that matter." : "Small steps make a big difference. Pick up where you left off."}</p>
      <form className="auth-form" onSubmit={submit}>{isRegister && <label>Your name<input autoComplete="name" required maxLength={60} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" /></label>}
        <label>Email address<input type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
        <label>Password<input type="password" autoComplete={isRegister ? "new-password" : "current-password"} required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" /></label>
        {error && <p className="error-message">{error}</p>}<button className="primary-button wide" disabled={status === "loading"}>{status === "loading" ? "One moment..." : isRegister ? "Create account" : "Sign in"} <ArrowRight size={17} /></button>
      </form><p className="auth-switch">{isRegister ? "Already have an account?" : "New to HabitSync?"} <a href={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</a></p>
    </section><p className="auth-caption"><Sparkles size={14} /> Progress over perfection, every single day.</p>
  </main>;
}
