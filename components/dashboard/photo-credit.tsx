import { photos, type Photo } from "@/lib/photos"

export function PhotoCredit({ image, overlay = false }: { image: Photo; overlay?: boolean }) {
  const { href, source, label } = photos[image]
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" title={label}
      className={overlay
        ? "absolute right-3 bottom-2.5 rounded-md bg-black/50 px-2 py-1 text-[10px] font-medium text-white hover:underline"
        : "text-xs text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-primary"}>
      Ảnh · {source}
    </a>
  )
}
