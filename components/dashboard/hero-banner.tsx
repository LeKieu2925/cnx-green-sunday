import Image from "next/image"
import Link from "next/link"
import { ArrowRight, QrCode, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { faculty, profile, region, university } from "@/lib/school"
import { PhotoCredit } from "./photo-credit"
import styles from "./hero-banner.module.css"

export function HeroBanner() {
  return (
    <section className={styles.banner} aria-labelledby="campaign-title">
      <Image src="/images/ven-bien.webp" alt="Rừng ngập mặn và điện gió ven biển Cà Mau" fill preload sizes="(min-width: 1280px) 1200px, 95vw" className="-z-20 object-cover object-[80%_58%]" />
      <div className={styles.copy}>
        <p className="mb-3 flex items-center gap-2 text-sm font-bold text-emerald-50 sm:text-base">
          <Sun size={21} className="fill-[#ffca46] text-[#ffca46]" /> Xin chào, {profile.name}!
        </p>
        <h1 id="campaign-title" className="font-extrabold">
          Lan tỏa lối sống <span className="relative text-[#c9f78d]">xanh
            <svg aria-hidden="true" viewBox="0 0 120 12" className="absolute -bottom-[0.15em] left-0 w-full fill-[#fbc23c]">
              <path d="M1 9Q56 -5 116 5Q121 7 116 9Q62 4 3 12Q-1 12 1 9Z" />
            </svg>
          </span>
        </h1>
        <p className="mt-5 mb-6 text-sm leading-relaxed text-emerald-50 sm:text-[15px]">
          {faculty}<span className="hidden sm:inline"> · </span><br className="sm:hidden" />{university}
          <br />Hoạt động tình nguyện tại {region}
        </p>
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <Button asChild className="h-11 rounded-full bg-[#d1f98f] font-bold text-[#123f2c] hover:bg-[#c1ed79] sm:px-5">
            <Link href="/hoat-dong">Tham gia ngay <ArrowRight /></Link>
          </Button>
          <Button asChild variant="outline" className="h-11 rounded-full border-white/45 bg-black/15 text-white hover:bg-white sm:px-5">
            <Link href="/qr-checkin"><QrCode /> QR của tôi</Link>
          </Button>
        </div>
      </div>
      <PhotoCredit image="ven-bien" overlay />
    </section>
  )
}
