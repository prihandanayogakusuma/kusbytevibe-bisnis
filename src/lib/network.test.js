import test from 'node:test'
import assert from 'node:assert/strict'
import { NORMAL, simulateNetwork } from './network.js'

const run = (change) => simulateNetwork({ ...NORMAL, ...change })

test('kondisi normal: semua status hijau', () => {
  assert.ok(Object.values(run({}).systems).every(({ tone }) => tone === 'ok'))
})

test('satu ISP putus: tetap online lewat ISP lain', () => {
  assert.equal(run({ isp1: false }).systems.internet.text, 'Lewat ISP 2')
  assert.equal(run({ isp2: false }).systems.internet.text, 'Lewat ISP 1')
  assert.equal(run({ isp1: false }).systems.cashier.text, 'Online')
})

test('kedua ISP putus: rekaman jalan, pantau dari HP terputus', () => {
  const { systems } = run({ isp1: false, isp2: false })
  assert.equal(systems.cctv.text, '8/8 merekam')
  assert.equal(systems.remote.text, 'Terputus')
  assert.equal(systems.cashier.text, 'Lokal saja')
})

test('listrik padam: hidup dari UPS, lalu mati saat baterai habis', () => {
  assert.equal(run({ power: false }).online, true)
  const { systems, live } = run({ power: false, battery: false })
  assert.equal(live, false)
  for (const id of ['internet', 'lan', 'cashier', 'guest', 'cctv']) assert.equal(systems[id].text, 'Mati')
  assert.equal(systems.web.text, 'Online')
})

test('Wi-Fi tamu ramai dan kamera rusak tidak mengganggu kasir', () => {
  const { systems } = run({ guestsNormal: false, camera: false })
  assert.equal(systems.cashier.text, 'Online')
  assert.equal(systems.guest.text, 'Dibatasi')
  assert.equal(systems.cctv.text, '7/8 merekam')
})
