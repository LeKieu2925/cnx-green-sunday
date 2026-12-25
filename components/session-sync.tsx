"use client"

import { useEffect } from "react"
import type { Role } from "@/lib/school"

// An App Router layout can outlive the session if a different tab changes accounts.
export function SessionSync({ role }: { role: Role | null }) {
  useEffect(() => {
    const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel("cnx-session") : null
    if (channel) {
      channel.onmessage = event => {
        if (event.data !== role) window.location.reload()
      }
      channel.postMessage(role)
    }
    function checkHistory(event: PageTransitionEvent) {
      if (event.persisted) window.location.reload()
    }
    window.addEventListener("pageshow", checkHistory)
    return () => {
      channel?.close()
      window.removeEventListener("pageshow", checkHistory)
    }
  }, [role])
  return null
}
