import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { copyToClipboard } from '../../lib/whatsapp.js'

const FEEDBACK = { done: 'Tersalin', failed: 'Gagal menyalin' }

/** `text` boleh berupa string atau fungsi yang menyusun teks saat tombol diklik. */
export default function CopyButton({ text, label = 'Salin', className = 'btn-secondary', disabled }) {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  const handleClick = async () => {
    const copied = await copyToClipboard(typeof text === 'function' ? text() : text)
    setStatus(copied ? 'done' : 'failed')
  }

  const Icon = status === 'done' ? Check : Copy
  return (
    <button type="button" className={className} onClick={handleClick} disabled={disabled}>
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      <span aria-live="polite">{FEEDBACK[status] ?? label}</span>
    </button>
  )
}
