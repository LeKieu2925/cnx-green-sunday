"use client"

import { useSyncExternalStore } from "react"
import { toast } from "sonner"

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange)
  window.addEventListener("cnx-change", onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener("cnx-change", onChange)
  }
}

// The sample screens share edits on this browser only.
export function useDemoList<T>(name: string, initial: T[]) {
  const key = `cnx:v1:${name}`
  const raw = useSyncExternalStore(subscribe, () => {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  }, () => null)

  let items = initial
  if (raw) {
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) items = parsed
    } catch {
      // Fall back to the original examples if stored data is unreadable.
    }
  }
  function save(next: T[]) {
    try {
      localStorage.setItem(key, JSON.stringify(next))
      window.dispatchEvent(new Event("cnx-change"))
      return true
    } catch {
      toast.error("Không lưu được thay đổi. Hãy kiểm tra quyền lưu trữ của trình duyệt.")
      return false
    }
  }
  return [items, save] as const
}
