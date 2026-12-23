import { useEffect, useRef, useState } from 'react'
import Photo from './Photo.jsx'
import LogoStage from './LogoStage.jsx'

const BRUSH = 0.24 // lebar sapuan dibanding lebar foto
const GRID = 12 // foto dibagi 12 x 12 kotak untuk menghitung bagian yang sudah terhapus
const CLEAR_AT = 0.5 // setelah separuh terhapus, sisanya memudar sendiri
const WIPE_MS = 1200 // lama sapuan otomatis saat diketuk
const WIPE_TURNS = 6 // jumlah sapuan bolak-balik dari atas ke bawah

/**
 * Foto yang terhapus mengikuti kursor dan memperlihatkan logo di baliknya.
 * Urutan lapisan dari bawah: logo, canvas (salinan foto yang dihapus), foto asli.
 * Di layar sentuh, ketukan menjalankan sapuan otomatis supaya usapan jari tetap menggulir halaman.
 */
export default function RevealPhoto({ className, ...photo }) {
  const [view, setView] = useState('photo') // 'photo' | 'erasing' | 'logo'
  const box = useRef(null)
  const canvas = useRef(null)
  const stroke = useRef(null)
  const frame = useRef(0)
  // Jenis input terakhir dari pointerdown. Event click di Safari iPhone tidak membawa pointerType.
  const pointer = useRef('mouse')

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  /** Menyalin foto ke canvas supaya siap dihapus. Mengembalikan false bila foto belum termuat. */
  const prepare = () => {
    const image = box.current.querySelector('img')
    if (!image.complete || !image.naturalWidth) return false
    const { width, height } = box.current.getBoundingClientRect()
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.current.width = Math.round(width * ratio)
    canvas.current.height = Math.round(height * ratio)
    const context = canvas.current.getContext('2d')
    context.scale(ratio, ratio)
    // Potongan yang sama dengan object-fit: cover.
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
    const w = image.naturalWidth * scale
    const h = image.naturalHeight * scale
    context.drawImage(image, (width - w) / 2, (height - h) / 2, w, h)
    context.globalCompositeOperation = 'destination-out'
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.lineWidth = width * BRUSH
    context.shadowColor = '#000'
    context.shadowBlur = 24 * ratio
    stroke.current = { context, width, height, last: null, cells: new Set() }
    setView('erasing')
    return true
  }

  const start = (event) => {
    if (event.pointerType === 'touch') return
    cancelAnimationFrame(frame.current)
    if (prepare()) erase(event)
  }

  /** Menghapus foto dengan gerakan menggosok bolak-balik, tanpa kursor. */
  const wipe = () => {
    const { context, width, height } = stroke.current
    const began = performance.now()
    let last = null
    const draw = (now) => {
      const progress = Math.min(Math.max((now - began) / WIPE_MS, 0), 1)
      const swing = (progress * WIPE_TURNS) % 2
      const x = width * (swing < 1 ? swing : 2 - swing)
      const y = height * progress
      const from = last ?? { x, y }
      context.beginPath()
      context.moveTo(from.x, from.y)
      context.lineTo(x + 0.01, y)
      context.stroke()
      last = { x, y }
      if (progress < 1) {
        frame.current = requestAnimationFrame(draw)
      } else {
        stroke.current = null
        setView('logo')
      }
    }
    frame.current = requestAnimationFrame(draw)
  }

  const move = (event) => {
    if (event.pointerType === 'touch') return
    // Dipakai .logo-tilt: -1 sampai 1 dari tengah foto.
    const bounds = box.current.getBoundingClientRect()
    box.current.style.setProperty('--tilt-x', (((event.clientX - bounds.left) / bounds.width) * 2 - 1).toFixed(3))
    box.current.style.setProperty('--tilt-y', (((event.clientY - bounds.top) / bounds.height) * 2 - 1).toFixed(3))
    erase(event)
  }

  const erase = (event) => {
    const current = stroke.current
    if (!current) return
    const { context, width, height, cells } = current
    const bounds = box.current.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const from = current.last ?? { x, y }
    context.beginPath()
    context.moveTo(from.x, from.y)
    context.lineTo(x + 0.01, y)
    context.stroke()
    current.last = { x, y }

    const radius = (width * BRUSH) / 2
    const steps = Math.ceil(Math.hypot(x - from.x, y - from.y) / radius) || 1
    for (let step = 0; step <= steps; step++) {
      const px = from.x + ((x - from.x) * step) / steps
      const py = from.y + ((y - from.y) * step) / steps
      for (let cell = 0; cell < GRID * GRID; cell++) {
        const cx = (((cell % GRID) + 0.5) * width) / GRID
        const cy = ((Math.floor(cell / GRID) + 0.5) * height) / GRID
        if (Math.hypot(cx - px, cy - py) <= radius) cells.add(cell)
      }
    }
    if (cells.size >= GRID * GRID * CLEAR_AT) {
      stroke.current = null
      setView('logo')
    }
  }

  const restore = (event) => {
    if (event.pointerType === 'touch') return
    stroke.current = null
    setView('photo')
  }

  const tap = () => {
    if (pointer.current === 'mouse') return
    cancelAnimationFrame(frame.current)
    stroke.current = null
    if (view !== 'photo') setView('photo')
    else if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !prepare()) setView('logo')
    else wipe()
  }

  return (
    <div
      ref={box}
      data-view={view}
      onPointerDown={(event) => (pointer.current = event.pointerType)}
      onPointerEnter={start}
      onPointerMove={move}
      onPointerLeave={restore}
      onClick={tap}
      className={`relative overflow-hidden rounded-2xl border border-line bg-canvas ${className}`}
    >
      <LogoStage active={view === 'logo'} />
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full ${view === 'logo' ? 'opacity-0 transition-opacity duration-500' : ''}`}
      />
      <Photo
        {...photo}
        className={`absolute inset-0 h-full w-full ${view === 'photo' ? 'transition-opacity duration-500' : 'opacity-0'} ${
          view === 'logo' ? 'transition-opacity duration-500' : ''
        }`}
      />
    </div>
  )
}
