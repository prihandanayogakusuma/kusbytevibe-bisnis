/** Logika simulasi jaringan: dari kondisi yang dipilih pengunjung ke status tiap sistem. */
export const NORMAL = { isp1: true, isp2: true, power: true, battery: true, guestsNormal: true, camera: true }

export const CAMERA_COUNT = 8

/** tone: 'ok' | 'warn' | 'danger' */
export function simulateNetwork({ isp1, isp2, power, battery, guestsNormal, camera }) {
  const live = power || battery // router, switch, access point, dan NVR mendapat daya
  const online = live && (isp1 || isp2)
  const bothIsp = isp1 && isp2
  const cameras = camera ? CAMERA_COUNT : CAMERA_COUNT - 1
  const status = (text, tone = 'ok') => ({ text, tone })
  const off = status('Mati', 'danger')

  const systems = {
    web: status('Online'),
    internet: !live ? off : !online ? status('Terputus', 'danger') : bothIsp ? status('2 ISP aktif') : status(`Lewat ISP ${isp1 ? 1 : 2}`, 'warn'),
    lan: live ? status('Aktif') : off,
    cashier: !live ? off : online ? status('Online') : status('Lokal saja', 'warn'),
    guest: !live ? off : !online ? status('Tanpa internet', 'danger') : guestsNormal ? status('Normal') : status('Dibatasi', 'warn'),
    cctv: live ? status(`${cameras}/${CAMERA_COUNT} merekam`, camera ? 'ok' : 'warn') : off,
    remote: online ? status('Tersedia') : status('Terputus', 'danger'),
    ups: power ? status('Siaga') : battery ? status('Memasok daya', 'warn') : status('Habis', 'danger'),
  }

  const messages = []
  if (!live) {
    messages.push(
      'Baterai UPS habis: router, switch, Wi-Fi, dan NVR ikut mati sampai listrik menyala. Lama cadangan tergantung kapasitas UPS.',
      'Web app di cloud tetap bisa dibuka pelanggan dari luar lokasi.',
    )
    return { live, online, systems, messages }
  }
  if (!online) {
    messages.push('Kedua ISP putus: internet di lokasi berhenti dan CCTV tidak bisa dipantau dari HP, tetapi jaringan lokal dan rekaman tetap jalan.')
  } else if (!bothIsp) {
    messages.push(`ISP ${isp1 ? 2 : 1} putus: trafik pindah otomatis ke ISP ${isp1 ? 1 : 2}, kasir tetap online.`)
  }
  if (!power) messages.push('Listrik padam: router, switch, Wi-Fi, dan NVR hidup dari UPS selama baterainya cukup.')
  if (!guestsNormal && online) messages.push('Wi-Fi tamu ramai: bandwidth tamu dibatasi, jalur kasir tetap diprioritaskan.')
  if (!camera) messages.push(`Satu kamera rusak: ${cameras} kamera lain tetap merekam, dan titik yang mati langsung terlihat di NVR.`)
  if (!messages.length) messages.push('Semua normal. Coba buat satu gangguan, atau beberapa sekaligus.')
  return { live, online, systems, messages }
}
