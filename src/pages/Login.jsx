import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useAuth } from "../lib/useAuth";
import { Navigate } from "react-router-dom";

const REMEMBER_KEY = "devwill_remember_login";

export default function Login() {
  const { user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // Carrega e-mail/senha salvos neste dispositivo (se o usuário marcou
  // "lembrar senha" numa vez anterior). Fica só no localStorage do
  // navegador local — nunca é enviado a lugar nenhum.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMEMBER_KEY);
      if (saved) {
        const { email: savedEmail, password: savedPassword } = JSON.parse(saved);
        setEmail(savedEmail ?? "");
        setPassword(savedPassword ?? "");
        setRemember(true);
      }
    } catch {
      // ignora dado corrompido
    }
  }, []);

  if (!loading && user) return <Navigate to="/admin" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);

      if (remember) {
        localStorage.setItem(
          REMEMBER_KEY,
          JSON.stringify({ email: email.trim(), password })
        );
      } else {
        localStorage.removeItem(REMEMBER_KEY);
      }

      navigate("/admin", { replace: true });
    } catch (err) {
      setError("E-mail ou senha inválidos.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm flex flex-col gap-6 bg-panel border border-neon/20 rounded-lg p-8 shadow-neon-sm"
      >
        <div className="flex flex-col gap-1">
          <span className="font-display text-[11px] tracking-[0.35em] text-neon-dim uppercase">
            painel dono
          </span>
          <h1 className="font-display text-2xl font-bold text-neon text-glow">
            DEV WILL
          </h1>
        </div>

        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-xs font-body text-neon-dim">
            E-mail
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-void border border-neon/25 rounded-md px-3 py-2.5 text-sm text-neon-soft outline-none focus:border-neon focus:shadow-neon-sm transition"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-body text-neon-dim">
            Senha
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-void border border-neon/25 rounded-md px-3 py-2.5 text-sm text-neon-soft outline-none focus:border-neon focus:shadow-neon-sm transition"
            />
          </label>
        </div>

        <label className="flex items-center gap-2 text-xs font-body text-neon-dim cursor-pointer select-none">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="accent-neon w-3.5 h-3.5"
          />
          Lembrar senha neste dispositivo
        </label>

        {error && <p className="text-xs text-red-400 font-body">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="font-display font-semibold tracking-wide text-void bg-neon rounded-md py-3 shadow-neon hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-50"
        >
          {submitting ? "ENTRANDO..." : "ENTRAR"}
        </button>
      </form>
    </main>
  );
}
