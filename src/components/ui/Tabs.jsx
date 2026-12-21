import { useRef } from 'react'
import { Code, Network } from 'lucide-react'
import { trackEvent } from '../../lib/analytics.js'

const ICONS = { web: Code, infra: Network }

/** Tab dua pilar (web / infra). Panel pasangannya memakai tabPanelProps(). */
export default function Tabs({ id, label, items, value, onChange }) {
  const refs = useRef({})

  const select = (next) => {
    if (next === value) return
    trackEvent('tab_switch', { section: id, tab: next })
    onChange(next)
  }

  const handleKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const index = items.findIndex((item) => item.id === value)
    const next = items[(index + step + items.length) % items.length].id
    select(next)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="grid w-full grid-cols-2 gap-1 rounded-xl border border-line bg-surface/80 p-1 sm:inline-grid sm:w-auto"
    >
      {items.map((item) => {
        const active = item.id === value
        const Icon = ICONS[item.id]
        return (
          <button
            key={item.id}
            ref={(node) => {
              refs.current[item.id] = node
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${item.id}`}
            aria-selected={active}
            aria-controls={`${id}-panel`}
            tabIndex={active ? 0 : -1}
            onClick={() => select(item.id)}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold leading-tight transition-colors sm:px-5 ${
              active ? 'bg-accent/15 text-accent-strong' : 'text-muted hover:text-heading'
            }`}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export const tabPanelProps = (id, value) => ({
  role: 'tabpanel',
  id: `${id}-panel`,
  'aria-labelledby': `${id}-tab-${value}`,
})
