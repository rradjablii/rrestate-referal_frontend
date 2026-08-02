import { useRef } from "react"
import { ImagePlus, X } from "lucide-react"
import { toast } from "sonner"

const MAX_IMAGES = 6

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// Real backend integration would upload files to object storage and store
// the returned URLs here instead of base64 data URLs — the ListingDto
// `imageUrls: string[]` shape doesn't change either way.
export function ImageUploader({
  value,
  onChange,
}: {
  value: string[]
  onChange: (next: string[]) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return

    const remaining = MAX_IMAGES - value.length
    if (remaining <= 0) {
      toast.error(`You can upload up to ${MAX_IMAGES} photos.`)
      return
    }

    const selected = Array.from(files).slice(0, remaining)
    const dataUrls = await Promise.all(selected.map(fileToDataUrl))
    onChange([...value, ...dataUrls])
  }

  function removeAt(index: number) {
    onChange(value.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {value.map((src, index) => (
          <div
            key={index}
            className="group relative aspect-square overflow-hidden rounded-lg border border-border"
          >
            <img
              src={src}
              alt={`Listing photo ${index + 1}`}
              className="size-full object-cover"
            />
            <button
              type="button"
              onClick={() => removeAt(index)}
              className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100"
              aria-label={`Remove photo ${index + 1}`}
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}

        {value.length < MAX_IMAGES && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border text-muted-foreground hover:bg-muted"
          >
            <ImagePlus className="size-5" />
            <span className="text-xs">Add photo</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          void handleFiles(e.target.files)
          e.target.value = ""
        }}
      />

      {value.length === 0 && (
        <p className="text-xs text-muted-foreground">
          No photos yet — listings with photos get more attention.
        </p>
      )}
    </div>
  )
}
