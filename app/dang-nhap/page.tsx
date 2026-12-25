import Image from "next/image"
import { redirect } from "next/navigation"
import { MapPin } from "lucide-react"
import { PhotoCredit } from "@/components/dashboard/photo-credit"
import { faculty, homeFor, region, university } from "@/lib/school"
import { getRole } from "@/lib/session"
import { LoginForm } from "./login-form"

export const metadata = { title: "Đăng nhập" }

export default async function LoginPage() {
  const role = await getRole()
  if (role) redirect(homeFor(role))
  return (
    <div className="grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_top_left,#d9f0df,transparent_52%),radial-gradient(ellipse_at_bottom_right,#e2f3ea,transparent_54%)] sm:p-7">
      <div className="grid w-full max-w-[510px] overflow-hidden bg-white shadow-[0_22px_80px_#123b2912] max-sm:min-h-dvh max-sm:grid-rows-[auto_1fr] sm:rounded-[30px] lg:max-w-[1110px] lg:grid-cols-[1.08fr_1fr]">
        <div className="relative isolate flex min-h-48 flex-col justify-end overflow-hidden bg-[#0e4030] px-6 py-10 text-white sm:min-h-60 sm:px-10 lg:min-h-[658px] lg:p-12 lg:pb-16">
          <Image src="/images/tinh-nguyen.webp" alt="Sinh viên Bạc Liêu thu gom rác ở đê biển Nhà Mát" fill preload
            sizes="(min-width: 1024px) 590px, 100vw" className="-z-20 object-cover object-[50%_34%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#002c1e] via-[#003420]/40 to-transparent lg:via-[#003420]/10" />
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase lg:mb-4 lg:text-sm">
            <MapPin size={17} className="text-[#d8fc8f]" /> {region}
          </p>
          <p className="text-[28px] leading-[1.17] font-extrabold tracking-tight text-balance lg:text-[44px]">
            Cùng nhau giữ màu <span className="text-[#c9f78d]">xanh quê hương</span>
          </p>
          <PhotoCredit image="tinh-nguyen" overlay />
        </div>
        <section className="flex flex-col justify-center px-6 py-8 sm:px-12 sm:py-10 lg:px-14 xl:px-[68px]">
          <div className="mb-7 flex items-center gap-2 text-[21px] font-extrabold tracking-tight text-[#113f30] lg:mb-12">
            <Image src="/green-sunday.svg" width={43} height={43} alt="" />
            <span>Chủ nhật <span className="text-primary">xanh</span></span>
          </div>
          <h1 className="text-[32px] font-extrabold tracking-tight text-[#103b2c] lg:text-4xl">Đăng nhập</h1>
          <p className="mt-3 mb-7 text-sm leading-relaxed font-medium text-muted-foreground">{faculty}<br />{university}</p>
          <LoginForm />
        </section>
      </div>
    </div>
  )
}
