import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { propertyTypeOptions } from "@/features/listings/schemas/listing.schemas"
import type { PropertyType } from "@/features/listings/types/listing.types"

export interface ListingFiltersValue {
  search: string
  propertyType: PropertyType | "ALL"
  minCommission: string
}

export function ListingFilters({
  value,
  onChange,
}: {
  value: ListingFiltersValue
  onChange: (next: ListingFiltersValue) => void
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by title or city…"
          className="pl-9"
          value={value.search}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
        />
      </div>

      <Select
        value={value.propertyType}
        onValueChange={(v) =>
          onChange({ ...value, propertyType: v as PropertyType | "ALL" })
        }
      >
        <SelectTrigger className="sm:w-48">
          <SelectValue placeholder="Property type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All property types</SelectItem>
          {propertyTypeOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Input
        type="number"
        placeholder="Min. commission %"
        className="sm:w-44"
        value={value.minCommission}
        onChange={(e) =>
          onChange({ ...value, minCommission: e.target.value })
        }
        min={0}
        max={100}
      />
    </div>
  )
}
