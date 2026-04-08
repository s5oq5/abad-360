import { useState, useRef } from "react";
import { ChevronDown, MapPin, SlidersHorizontal, X } from "lucide-react";
import { cities, types, statuses } from "@/data/projects";

interface FilterBarProps {
  city: string;
  type: string;
  status: string;
  onCityChange: (v: string) => void;
  onTypeChange: (v: string) => void;
  onStatusChange: (v: string) => void;
}

const FilterDropdown = ({
  label,
  icon,
  options,
  value,
  onChange,
}: {
  label: string;
  icon?: React.ReactNode;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors hover:border-accent/50"
      >
        {icon}
        <span>{value === "الكل" ? label : value}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full right-0 z-20 mt-1 min-w-[200px] rounded-lg border border-border bg-card py-1 shadow-lg">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => { onChange(opt); setOpen(false); }}
                className={`block w-full px-4 py-2.5 text-right text-sm transition-colors hover:bg-muted ${
                  value === opt ? "text-accent font-medium bg-accent/5" : "text-foreground"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const FilterBar = ({ city, type, status, onCityChange, onTypeChange, onStatusChange }: FilterBarProps) => {
  const activeTags = [
    ...(type !== "الكل" ? [{ label: type, clear: () => onTypeChange("الكل") }] : []),
    ...(city !== "الكل" ? [{ label: city, clear: () => onCityChange("الكل") }] : []),
    ...(status !== "الكل" ? [{ label: status, clear: () => onStatusChange("الكل") }] : []),
  ];

  const clearAll = () => {
    onCityChange("الكل");
    onTypeChange("الكل");
    onStatusChange("الكل");
  };

  return (
    <div className="space-y-3">
      {/* Filter Dropdowns Row */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-sm">
        {/* Search by city */}
        <div className="flex flex-1 min-w-[200px] items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="البحث بواسطة المدينة، المنطقة"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            readOnly
          />
        </div>

        <FilterDropdown
          label="نوع العقار"
          options={types}
          value={type}
          onChange={onTypeChange}
        />
        <FilterDropdown
          label="المدينة"
          options={cities}
          value={city}
          onChange={onCityChange}
          icon={<MapPin className="h-3.5 w-3.5 text-muted-foreground" />}
        />
        <FilterDropdown
          label="حالة المشروع"
          options={statuses}
          value={status}
          onChange={onStatusChange}
        />

        <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-foreground transition-colors hover:border-accent/50">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          مزيد من التصفيات
          {activeTags.length > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
              {activeTags.length}
            </span>
          )}
        </button>
      </div>

      {/* Active Filter Tags */}
      {activeTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={clearAll} className="text-sm font-medium text-accent hover:underline">
            مسح الكل
          </button>
          {activeTags.map((tag) => (
            <span
              key={tag.label}
              className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground"
            >
              {tag.label}
              <button onClick={tag.clear}>
                <X className="h-3.5 w-3.5 text-accent hover:text-destructive transition-colors" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterBar;
