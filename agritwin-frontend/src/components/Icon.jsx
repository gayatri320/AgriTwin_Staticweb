import { Sprout, Warehouse, Truck, Store, TrendingUp, CloudSun, Route, Gauge } from 'lucide-react'
const M = { Sprout, Warehouse, Truck, Store, TrendingUp, CloudSun, Route, Gauge }
export default function Icon({ name, size = 24 }) { const C = M[name] || Sprout; return <C size={size} aria-hidden="true" /> }
