import { useState } from "react"
import { Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function ListingGallery({
  imageUrls,
  title,
}: {
  imageUrls: string[]
  title: string
}) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (imageUrls.length === 0) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-lg bg-muted">
        <Building2 className="size-16 text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div className="aspect-video overflow-hidden rounded-lg bg-muted">
        <img
          src={imageUrls[activeIndex]}
          alt={title}
          className="size-full object-cover"
        />
      </div>
      {imageUrls.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {imageUrls.map((src, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "size-16 shrink-0 overflow-hidden rounded-md border-2",
                index === activeIndex ? "border-primary" : "border-transparent",
              )}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${index + 1}`}
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
