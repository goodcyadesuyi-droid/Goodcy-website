"use client";

import { useEffect, useState } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((error) => {
        console.error("Mamba FX service worker registration failed:", error);
      });
    }
  }, []);
  return null;
}

export function InstallAppButton() {
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [installed, setInstalled] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches || (navigator as any).standalone) {
      setInstalled(true);
    }
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setShowHelp(false);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!installPrompt) {
      setShowHelp((value) => !value);
      return;
    }
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  if (installed) return <span className="pwa-installed" role="status">✓ App installed</span>;

  return (
    <div className="pwa-install-wrap">
      <button className="pwa-install-button" type="button" onClick={install}>
        <span aria-hidden="true">⇩</span> Install app
      </button>
      {showHelp && (
        <div className="pwa-install-help" role="status">
          <strong>Install Mamba FX Academy</strong>
          <p>In Chrome, tap the ⋮ menu and choose “Install app” or “Add to Home screen”. If that option is missing, reload this page after it has finished loading.</p>
          <button type="button" onClick={() => setShowHelp(false)}>Got it</button>
        </div>
      )}
    </div>
  );
}
