import { QRSection } from "@/components/dashboard/qr-section"

export const metadata = { title: "QR Check-in" }

export default function QRCheckinPage() {
  return (
    <>
      <h1 className="page-title mb-6">QR Check-in</h1>
      <QRSection />
    </>
  )
}
