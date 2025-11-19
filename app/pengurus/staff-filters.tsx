'use client'

import { ChevronDown } from 'lucide-react'

interface StaffFiltersProps {
  generations: string[]
  divisions: string[]
  selectedGeneration: string
  selectedDivision: string
  onGenerationChange: (generation: string) => void
  onDivisionChange: (division: string) => void
}

export function StaffFilters({
  generations,
  divisions,
  selectedGeneration,
  selectedDivision,
  onGenerationChange,
  onDivisionChange,
}: StaffFiltersProps) {
  return (
    <section className="bg-background border-b border-border py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4">
          {/* Generation Selector - Changed from button badges to select dropdown */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block">
              Pilih Angkatan
            </label>
            <div className="relative inline-block w-full sm:w-64">
              <select
                value={selectedGeneration}
                onChange={(e) => onGenerationChange(e.target.value)}
                className="w-full px-4 py-2 bg-card border border-border rounded-md text-sm font-medium text-foreground appearance-none cursor-pointer hover:border-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {generations.map((gen) => (
                  <option key={gen} value={gen}>
                    {gen}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          {/* Division Filter */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block">
              Filter Divisi
            </label>
            <div className="flex flex-wrap gap-2">
              {divisions.map((division) => (
                <button
                  key={division}
                  onClick={() => onDivisionChange(division)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-smooth ${
                    selectedDivision === division
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border text-foreground hover:border-primary'
                  }`}
                >
                  {division}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
