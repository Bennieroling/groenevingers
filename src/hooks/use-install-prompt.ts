import { useEffect, useState } from "react"

const DISMISS_KEY = "seeder_install_prompt_dismissed"

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>
}

function detectIosStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || (window.navigator as Navigator & { standalone?: boolean }).standalone === true
}

function detectIosSafari() {
  const ua = window.navigator.userAgent.toLowerCase()
  const isIos = /iphone|ipad|ipod/.test(ua)
  const isWebkit = /webkit/.test(ua)
  const isOtherBrowser = /crios|fxios|edgios/.test(ua)

  return isIos && isWebkit && !isOtherBrowser
}

export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(() => detectIosStandalone())
  const [isIosManualInstall] = useState(() => detectIosSafari() && !detectIosStandalone())
  const [isDismissed, setIsDismissed] = useState(() => window.localStorage.getItem(DISMISS_KEY) === "1")

  useEffect(() => {
    function handleBeforeInstallPrompt(event: Event) {
      event.preventDefault()
      setDeferredPrompt(event as BeforeInstallPromptEvent)
    }

    function handleAppInstalled() {
      setIsInstalled(true)
      setDeferredPrompt(null)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    window.addEventListener("appinstalled", handleAppInstalled)

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
      window.removeEventListener("appinstalled", handleAppInstalled)
    }
  }, [])

  async function promptInstall() {
    if (!deferredPrompt) {
      return false
    }

    await deferredPrompt.prompt()
    const result = await deferredPrompt.userChoice

    if (result.outcome === "accepted") {
      setIsInstalled(true)
    }

    setDeferredPrompt(null)
    return result.outcome === "accepted"
  }

  function dismissPrompt() {
    setIsDismissed(true)
    window.localStorage.setItem(DISMISS_KEY, "1")
  }

  return {
    canPrompt: Boolean(deferredPrompt),
    isInstalled,
    isIosManualInstall,
    isDismissed,
    promptInstall,
    dismissPrompt,
    resetPromptDismissal() {
      setIsDismissed(false)
      window.localStorage.removeItem(DISMISS_KEY)
    },
  }
}
