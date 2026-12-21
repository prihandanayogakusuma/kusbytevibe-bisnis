import { Cable, Cctv, Cloud, Globe, LayoutDashboard, Network, Router, ShoppingCart, Wifi } from 'lucide-react'

const ICONS = {
  globe: Globe,
  cart: ShoppingCart,
  dashboard: LayoutDashboard,
  cloud: Cloud,
  router: Router,
  network: Network,
  wifi: Wifi,
  cctv: Cctv,
  cable: Cable,
}

export default function ServiceIcon({ name, className }) {
  const Icon = ICONS[name] ?? Globe
  return <Icon className={className} aria-hidden="true" />
}
