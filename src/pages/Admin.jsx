import { useEffect, useState } from "react";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { auth, db } from "../lib/firebase";

export default function Admin() {
  const [title, setTitle] = useState("DEV WILL");
  const [buttonText, setButtonText] = useState("DOWNLOAD APK");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    (async () => {
      const snap = await getDoc(doc(db, "config", "site"));
      if (snap.exists()) {
        const data = snap.data();
        setTitle(data.title ?? "DEV WILL");
        setButtonText(data.buttonText ?? "DOWNLOAD APK");
        setDownloadUrl(data.downloadUrl ?? "");
      }
      setLoadingDoc(false);
    })();
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      await setDoc(doc(db, "config", "site"), {
        title: title.trim() || "DEV WILL",
        buttonText: buttonText.trim() || "DOWNLOAD APK",
        downloadUrl: downloadUrl.trim(),
        downloadType: "link",
        updatedAt: serverTimestamp()
      });
      setMessage("Alterações salvas.");
    } catch (err) {
      setMessage("Erro ao salvar. Confira as regras do Firestore.");
    } finally {
      setSaving(false);
    }
  }

  if (loadingDoc) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-void">
        <span className="text-neon animate-pulse font-display text-sm tracking-widest">
          CARREGANDO
        </span>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-6 py-10 flex justify-center">
      <div className="w-full max-w-lg flex flex-col gap-8">
        <header className="flex items-center justify-between">
          <div>
            <span className="font-display text-[11px] tracking-[0.35em] text-neon-dim uppercase">
              painel dono
            </span>
            <h1 className="font-display text-2xl font-bold text-neon text-glow">
              DEV WILL
            </h1>
          </div>
          <button
            onClick={() => signOut(auth)}
            className="text-xs font-display tracking-wide text-neon-dim border border-neon/25 rounded-md px-3 py-2 hover:border-neon hover:text-neon transition"
          >
            SAIR
          </button>
        </header>

        <form
          onSubmit={handleSave}
          className="flex flex-col gap-6 bg-panel border border-neon/20 rounded-lg p-6"
        >
          <label className="flex flex-col gap-1.5 text-xs font-body text-neon-dim">
            Nome principal do site
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={40}
              className="bg-void border border-neon/25 rounded-md px-3 py-2.5 text-sm text-neon-soft outline-none focus:border-neon focus:shadow-neon-sm transition"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-body text-neon-dim">
            Nome do botão de download
            <input
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
              maxLength={30}
              className="bg-void border border-neon/25 rounded-md px-3 py-2.5 text-sm text-neon-soft outline-none focus:border-neon focus:shadow-neon-sm transition"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-body text-neon-dim">
            Link do APK (Mediafire, Google Drive, GitHub Releases, etc.)
            <input
              type="url"
              placeholder="https://..."
              value={downloadUrl}
              onChange={(e) => setDownloadUrl(e.target.value)}
              className="bg-void border border-neon/25 rounded-md px-3 py-2.5 text-sm text-neon-soft outline-none focus:border-neon focus:shadow-neon-sm transition"
            />
          </label>

          {downloadUrl && (
            <p className="text-[11px] text-neon-dim/80 font-body break-all -mt-4">
              Link atual: {downloadUrl}
            </p>
          )}

          {message && <p className="text-xs text-neon font-body">{message}</p>}

          <button
            type="submit"
            disabled={saving}
            className="font-display font-semibold tracking-wide text-void bg-neon rounded-md py-3 shadow-neon hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-50"
          >
            {saving ? "SALVANDO..." : "SALVAR ALTERAÇÕES"}
          </button>
        </form>
      </div>
    </main>
  );
}
