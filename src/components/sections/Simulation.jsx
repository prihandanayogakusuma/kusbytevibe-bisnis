import { useState } from 'react'
import { BatteryFull, BatteryWarning, Camera, CameraOff, Plug, RotateCcw, Unplug, Users, Wifi, Zap, ZapOff } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { NORMAL, simulateNetwork } from '../../lib/network.js'

// Urutan tiap pasangan: [kondisi normal, kondisi terganggu]
const CONTROLS = [
  { id: 'isp1', labels: ['Putuskan ISP 1', 'Sambungkan ISP 1'], notes: ['Sekarang aktif', 'Terputus'], icons: [Unplug, Plug] },
  { id: 'isp2', labels: ['Putuskan ISP 2', 'Sambungkan ISP 2'], notes: ['Sekarang aktif', 'Terputus'], icons: [Unplug, Plug] },
  { id: 'power', labels: ['Matikan listrik', 'Nyalakan listrik'], notes: ['Sekarang menyala', 'Padam'], icons: [ZapOff, Zap] },
  { id: 'battery', labels: ['Habiskan baterai UPS', 'Isi baterai UPS'], notes: ['Baterai penuh', 'Habis'], icons: [BatteryWarning, BatteryFull] },
  { id: 'guestsNormal', labels: ['Ramaikan Wi-Fi tamu', 'Sepikan Wi-Fi tamu'], notes: ['Sekarang normal', 'Sedang ramai'], icons: [Users, Wifi] },
  { id: 'camera', labels: ['Rusakkan satu kamera', 'Perbaiki kamera'], notes: ['8 kamera aktif', '1 kamera mati'], icons: [CameraOff, Camera] },
]

const SYSTEMS = [
  { id: 'internet', name: 'Internet (MikroTik)' },
  { id: 'lan', name: 'Switch Cisco & VLAN' },
  { id: 'cashier', name: 'Jaringan kasir' },
  { id: 'guest', name: 'Wi-Fi tamu' },
  { id: 'cctv', name: 'CCTV & NVR' },
  { id: 'remote', name: 'Pantau CCTV dari HP' },
  { id: 'ups', name: 'UPS' },
  { id: 'web', name: 'Web & App di cloud' },
]

const TONES = { ok: 'text-ok', warn: 'text-warn', danger: 'text-danger' }

/** Simulasi interaktif: pengunjung membuat gangguan dan melihat apa yang tetap jalan. */
export default function Simulation() {
  const [state, setState] = useState(NORMAL)
  const result = simulateNetwork(state)
  const changed = Object.values(state).includes(false)

  const toggle = (id) =>
    setState((current) => {
      const next = { ...current, [id]: !current[id] }
      if (next.power) next.battery = true // listrik menyala: baterai terisi lagi
      return next
    })

  return (
    <section id="simulasi" className="section">
      <div className="container-page grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading title="Coba matikan internetnya">
            Buat gangguan yang biasa terjadi di lapangan, lalu lihat apa yang tetap berjalan. Seperti inilah jaringan yang kami rancang:
            selalu ada jalur cadangan.
          </SectionHeading>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-8">
            {CONTROLS.map(({ id, notes, ...control }) => {
              const locked = id === 'battery' && state.power
              return (
                <SwitchTile
                  key={id}
                  {...control}
                  notes={locked ? ['Saat listrik padam', ''] : notes}
                  on={state[id]}
                  disabled={locked}
                  onClick={() => toggle(id)}
                />
              )
            })}
          </div>
          <ul aria-live="polite" className="mt-5 grid min-h-[5rem] content-start gap-2 font-medium leading-relaxed text-heading">
            {result.messages.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
          {changed && (
            <button type="button" onClick={() => setState(NORMAL)} className="btn-secondary mt-4 min-h-11 px-4 py-2 text-sm">
              <RotateCcw className="size-4" aria-hidden="true" />
              Pulihkan semua
            </button>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl shadow-shade/60">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-sm sm:px-5">
            <h3 className="font-semibold">Live System Monitor</h3>
            <span className="text-muted">Simulasi</span>
          </div>
          <Topology state={state} result={result} />
          <dl className="grid grid-cols-2 gap-px border-t border-line bg-line">
            {SYSTEMS.map(({ id, name }) => {
              const { text, tone } = result.systems[id]
              return (
                <div key={id} className="bg-surface px-4 py-3 sm:px-5">
                  <dt className="text-sm text-body">{name}</dt>
                  <dd className={`mt-1 flex items-center gap-2 text-sm font-semibold ${TONES[tone]}`}>
                    <span className="size-2 shrink-0 rounded-full bg-current" aria-hidden="true" />
                    {text}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </section>
  )
}

function SwitchTile({ on, disabled, onClick, labels, notes, icons }) {
  const state = on ? 0 : 1
  const Icon = icons[state]
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-start gap-2 rounded-xl border px-3 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:flex-row sm:gap-3 sm:px-4 ${
        on ? 'border-line-strong bg-canvas enabled:hover:border-accent' : 'border-warn bg-warn/10'
      }`}
    >
      <Icon className={`size-5 shrink-0 sm:mt-0.5 ${on ? 'text-accent' : 'text-warn'}`} aria-hidden="true" />
      <span>
        <span className="block text-sm font-semibold text-heading sm:text-base">{labels[state]}</span>
        <span className="block text-sm text-muted">{notes[state]}</span>
      </span>
    </button>
  )
}

const ACTIVE = 'rgb(var(--accent))'
const DOWN = 'rgb(var(--danger))'
const BACKUP = 'rgb(var(--warn))'
const NODE_COLORS = { ok: undefined, warn: BACKUP, danger: DOWN }

function Cable({ d, color = ACTIVE, flowing = true }) {
  return (
    <g fill="none" strokeWidth="2">
      <path d={d} stroke="rgb(var(--line-strong))" />
      {flowing && <path d={d} stroke={color} className="cable-flow" />}
    </g>
  )
}

function Node({ x, y, w, label, note, color }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="40" rx="8" fill="rgb(var(--canvas))" stroke={color ?? 'rgb(var(--line-strong))'} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + 17} textAnchor="middle" fill="rgb(var(--heading))" fontSize="12" fontWeight="600">
        {label}
      </text>
      <text x={x + w / 2} y={y + 31} textAnchor="middle" fill={color ?? 'rgb(var(--muted))'} fontSize="11">
        {note}
      </text>
    </g>
  )
}

function Topology({ state: { isp1, isp2, power }, result: { live, online, systems } }) {
  const wan = isp1 && isp2 ? ACTIVE : BACKUP
  const supply = power ? ACTIVE : BACKUP
  const isp = (up, other) => ({ note: up ? 'Aktif' : 'Putus', color: up ? (other ? undefined : BACKUP) : DOWN })
  const system = (id) => ({ note: systems[id].text, color: NODE_COLORS[systems[id].tone] })
  const guest = systems.guest.tone === 'danger' && live ? { note: 'Offline', color: DOWN } : system('guest')
  return (
    <svg
      viewBox="0 0 342 208"
      className="mx-auto block w-full max-w-lg px-2 py-4"
      role="img"
      aria-label="Topologi: dua ISP masuk ke router MikroTik, lalu ke switch Cisco yang membagi jaringan ke Wi-Fi tamu, kasir, serta CCTV dan NVR, dengan cadangan daya UPS"
    >
      <Cable d="M60 34 H70 V74 H80" color={wan} flowing={live && isp1} />
      <Cable d="M60 114 H70 V74 H80" color={wan} flowing={live && isp2} />
      <Cable d="M156 74 H172" flowing={live} />
      <Cable d="M240 74 H248 V24 H256" color={systems.guest.tone === 'warn' ? BACKUP : ACTIVE} flowing={online} />
      <Cable d="M240 74 H256" flowing={live} />
      <Cable d="M240 74 H248 V124 H256" flowing={live} />
      <Cable d="M132 184 H118 V94" color={supply} flowing={live} />
      <Cable d="M192 184 H206 V94" color={supply} flowing={live} />
      <Cable d="M192 184 H297 V144" color={supply} flowing={live} />

      <Node x={4} y={14} w={56} label="ISP 1" {...isp(isp1, isp2)} />
      <Node x={4} y={94} w={56} label="ISP 2" {...isp(isp2, isp1)} />
      <Node x={80} y={54} w={76} label="MikroTik" note={!live ? 'Mati' : online ? 'Failover' : 'Tanpa ISP'} color={online ? ACTIVE : DOWN} />
      <Node x={172} y={54} w={68} label="Cisco" note={live ? 'Switch' : 'Mati'} color={live ? ACTIVE : DOWN} />
      <Node x={256} y={4} w={82} label="Wi-Fi tamu" {...guest} />
      <Node x={256} y={54} w={82} label="Kasir" {...system('cashier')} />
      <Node x={256} y={104} w={82} label="CCTV, NVR" {...system('cctv')} />
      <Node x={132} y={164} w={60} label="UPS" note={power ? 'Siaga' : live ? 'Memasok' : 'Habis'} color={NODE_COLORS[systems.ups.tone]} />
    </svg>
  )
}
