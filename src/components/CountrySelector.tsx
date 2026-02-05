import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Country } from '../types'

interface CountrySelectorProps {
  countries: Country[]
  selectedCountry: string
  onCountryChange: (code: string) => void
}

export function CountrySelector({
  countries,
  selectedCountry,
  onCountryChange,
}: CountrySelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

  const selected = countries.find((c) => c.code === selectedCountry)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors text-sm font-medium"
        aria-label="Select country"
        aria-expanded={isOpen}
      >
        <span className="max-w-xs truncate">{selected?.name || 'Select Country'}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto min-w-48">
          {countries.map((country) => (
            <button
              key={country.code}
              onClick={() => {
                onCountryChange(country.code)
                setIsOpen(false)
              }}
              className={`w-full text-left px-4 py-2 hover:bg-accent/20 transition-colors text-sm ${
                selectedCountry === country.code ? 'bg-accent/30 text-accent font-semibold' : ''
              }`}
              aria-label={country.name}
            >
              {country.name}
            </button>
          ))}
        </div>
      )}

      {/* Close dropdown when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
