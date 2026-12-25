import "server-only"
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto"
import { deflateRawSync, inflateRawSync } from "node:zlib"
import { cookies } from "next/headers"

// A server-only key for the local demo. Set CNX_SESSION_SECRET for multiple instances.
const runtime = globalThis as typeof globalThis & { cnxDemoKey?: Buffer }
const key = process.env.CNX_SESSION_SECRET
  ? createHash("sha256").update(process.env.CNX_SESSION_SECRET).digest()
  : (runtime.cnxDemoKey ??= randomBytes(32))

type CookieName = "cnx-session" | "cnx-roster" | "cnx-events" | "cnx-enrolled"

export async function readCookie<T>(name: CookieName, fallback: T): Promise<T> {
  const data = (await cookies()).get(name)?.value
  if (!data) return fallback
  try {
    const bytes = Buffer.from(data, "base64url")
    const decipher = createDecipheriv("aes-256-gcm", key, bytes.subarray(0, 12))
    decipher.setAAD(Buffer.from(name))
    decipher.setAuthTag(bytes.subarray(12, 28))
    const plain = Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()])
    const { value, expires } = JSON.parse(inflateRawSync(plain).toString())
    return expires > Date.now() ? value : fallback
  } catch {
    return fallback
  }
}

// The demo has no database. Keep the small sample datasets on this browser across logins.
export async function writeCookie(name: CookieName, value: unknown) {
  const maxAge = name === "cnx-session" ? 8 * 3600 : 30 * 86400
  const iv = randomBytes(12)
  const cipher = createCipheriv("aes-256-gcm", key, iv)
  cipher.setAAD(Buffer.from(name))
  const plain = JSON.stringify({ value, expires: Date.now() + maxAge * 1000 })
  const encrypted = Buffer.concat([cipher.update(deflateRawSync(plain)), cipher.final()])
  const data = Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url")
  if (data.length > 3800) return "Bộ nhớ dữ liệu mẫu đã đầy. Hãy thử rút ngắn nội dung."
  const jar = await cookies()
  jar.set(name, data, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge })
  return ""
}
