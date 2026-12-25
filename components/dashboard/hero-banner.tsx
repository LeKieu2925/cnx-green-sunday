import Image from "next/image"
import Link from "next/link"
import { ArrowRight, QrCode, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import styles from "./hero-banner.module.css"

export function HeroBanner() {
  return (
    <section className={styles.banner} aria-labelledby="campaign-title">
      <Image src="/images/campaign.webp" alt="" fill preload unoptimized className={styles.art} />
      <div className={styles.copy}>
        <p className="mb-3 flex items-center gap-2 text-sm font-bold text-[#176444] sm:text-base">
          <Sun size={21} className="fill-[#ffca46] text-[#efa014]" /> Xin chào, Mỹ Kiều!
        </p>
        <h1 id="campaign-title" className="font-extrabold text-[#103d2e]">
          Lan tỏa lối sống <span className="relative text-primary">xanh
            <svg aria-hidden="true" viewBox="0 0 120 12" className="absolute -bottom-[0.15em] left-0 w-full fill-[#fbc23c]">
              <path d="M1 9Q56 -5 116 5Q121 7 116 9Q62 4 3 12Q-1 12 1 9Z" />
            </svg>
          </span>
        </h1>
        <p className={styles.description}>
          Tham gia hoạt động tình nguyện, tích lũy Điểm xanh và cùng xây dựng cộng đồng bền vững.
        </p>
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <Button asChild className="rounded-full shadow-[0_4px_10px_#105f4122]">
            <Link href="/hoat-dong">Tham gia ngay <ArrowRight /></Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-[#b1d4ba] bg-white/90 text-[#155739] hover:bg-white">
            <Link href="/qr-checkin"><QrCode /> QR của tôi</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
