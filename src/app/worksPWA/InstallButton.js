"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

function isIOSDevice() {
  return (
    /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
    (window.navigator.platform === "MacIntel" &&
      window.navigator.maxTouchPoints > 1)
  );
}

export default function InstallButton() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installationStatus, setInstallationStatus] = useState("checking");
  const [isIOS, setIsIOS] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    const standaloneQuery = window.matchMedia("(display-mode: standalone)");
    const updateInstalledState = () => {
      setInstallationStatus(
        standaloneQuery.matches || window.navigator.standalone === true
          ? "installed"
          : "not-installed",
      );
    };

    updateInstalledState();

    const handleInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    const handleAppInstalled = () => {
      setInstallationStatus("installed");
      setInstallPrompt(null);
      setShowInstructions(false);
    };

    if (typeof standaloneQuery.addEventListener === "function") {
      standaloneQuery.addEventListener("change", updateInstalledState);
    } else {
      standaloneQuery.addListener(updateInstalledState);
    }
    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      if (typeof standaloneQuery.removeEventListener === "function") {
        standaloneQuery.removeEventListener("change", updateInstalledState);
      } else {
        standaloneQuery.removeListener(updateInstalledState);
      }
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) {
      setIsIOS(isIOSDevice());
      setShowInstructions((visible) => !visible);
      return;
    }

    try {
      await installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      setInstallPrompt(null);

      if (outcome === "accepted") {
        setInstallationStatus("installed");
      }
    } catch {
      setInstallPrompt(null);
      setIsIOS(isIOSDevice());
      setShowInstructions(true);
    }
  };

  if (installationStatus !== "not-installed") {
    return null;
  }

  return (
    <>
      <div
        id="install-app-instructions"
        role="status"
        hidden={!showInstructions}
        className="fixed bottom-40 right-6 z-[999] max-w-[min(20rem,calc(100vw-3rem))] rounded-2xl border border-border bg-card p-4 text-sm text-foreground shadow-lift"
      >
        <div className="mb-1 flex items-center justify-between gap-3">
          <p className="font-semibold">Install KPPOR Travel</p>
          <button
            type="button"
            onClick={() => setShowInstructions(false)}
            aria-label="Close install instructions"
            className="rounded-md p-1 text-muted-foreground transition hover:bg-muted"
          >
            <X size={16} />
          </button>
        </div>
        <p>
          {isIOS
            ? "In Safari, tap Share, then choose Add to Home Screen."
            : "Open your browser menu and choose Install app or Add to Home screen."}
        </p>
      </div>

      <button
        type="button"
        onClick={handleInstall}
        aria-label="Install KPPOR Travel app"
        aria-controls="install-app-instructions"
        aria-expanded={showInstructions}
        className="fixed bottom-24 right-6 z-[999] flex h-14 w-14 items-center justify-center rounded-full border border-border bg-card text-primary shadow-lift transition hover:scale-110 hover:shadow-glow"
      >
        <Download size={23} aria-hidden="true" />
      </button>
    </>
  );
}
