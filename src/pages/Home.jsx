import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

const DEFAULT_CONFIG = {
  title: "DEV WILL",
  buttonText: "DOWNLOAD APK",
  downloadUrl: ""
};

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export default function Home() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [status, setStatus] = useState("loading"); // loading | ready | empty
  const [downloading, setDownloading] = useState(false);
  const navigate = useNavigate();
  const tapCount = useRef(0);
  const tapTimer = useRef(null);

  function handleSecretTap() {
    tapCount.current += 1;

    if (tapTimer.current) clearTimeout(tapTimer.current);
    tapTimer.current = setTimeout(() => {
      tapCount.current = 0;
    }, 1500);

    if (tapCount.current >= 5) {
      tapCount.current = 0;
      navigate("/login");
    }
  }

  useEffect(() => {
    const ref = doc(db, "config", "site");
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        setConfig({ ...DEFAULT_CONFIG, ...data });
        setStatus(data.downloadUrl ? "ready" : "empty");
      } else {
        setStatus("empty");
      }
    });
    return unsub;
  }, []);

  function handleDownload() {
    if (!config.downloadUrl || downloading) return;
    setDownloading(true);

    // Dispara o download programaticamente em vez de navegar até a
    // página do link. Funciona de forma confiável quando o link é um
    // arquivo hospedado no Firebase Storage (recomendado). Para links
    // externos, o navegador ainda pode abrir a página de origem se o
    // servidor de destino não enviar um cabeçalho de download direto
    // — isso é uma limitação do navegador, não do site.
    const link = document.createElement("a");
    link.href = config.downloadUrl;
    link.setAttribute("download", "");
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setDownloading(false), 1500);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent opacity-70" />

      <div className="flex flex-col items-center text-center gap-10 max-w-md w-full">
        <div className="flex flex-col items-center gap-2">
          <span className="font-display text-[11px] tracking-[0.35em] text-neon-dim uppercase">
            {status === "ready" ? "status: online" : status === "empty" ? "status: aguardando link" : "status: —"}
          </span>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-neon text-glow tracking-tight">
            {config.title}
            <span className="animate-pulse">_</span>
          </h1>
        </div>

        <button
          onClick={handleDownload}
          disabled={status !== "ready"}
          className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 font-display font-semibold tracking-wide text-void bg-neon rounded-md shadow-neon transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] disabled:opacity-40 disabled:hover:scale-100 disabled:cursor-not-allowed"
        >
          <DownloadIcon />
          {downloading ? "BAIXANDO..." : config.buttonText}
        </button>

        {status === "empty" && (
          <p className="text-xs text-neon-dim font-body">
            Nenhum arquivo disponível no momento.
          </p>
        )}
      </div>

      <footer
        onClick={handleSecretTap}
        className="absolute bottom-6 text-[10px] tracking-[0.3em] text-neon-dim/70 font-display uppercase cursor-default select-none"
      >
        Dev Will
      </footer>
    </main>
  );
}
