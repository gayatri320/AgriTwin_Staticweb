// ALL VALUES ARE SAMPLE / DEMONSTRATION DATA – not live or real predictions.
export const NAV = [['home','Home'],['about','About'],['features','Features'],['twin','Digital Twin'],['analytics','Analytics'],['contact','Contact']]

export const SLIDES = [
  { src: '/assets/images/slide1.svg', title: 'Nashik Vineyard Rows', text: 'Grape belts around Nashik monitored from vine to cold chain.' },
  { src: '/assets/images/slide2.svg', title: 'Wheat Harvest Fields', text: 'Harvest-readiness windows estimated per field cluster.' },
  { src: '/assets/images/slide3.svg', title: 'Tomato Growing Zones', text: 'Perishable crops tracked against transit and storage time.' },
  { src: '/assets/images/slide4.svg', title: 'Onion Storage Yard', text: 'Inventory and spoilage risk visualised per storage facility.' },
]

export const CROPS = [
  { name: 'Onion', health: 88, ready: 72, risk: 'Low', insight: 'Bulb size on track. Dry weather in the next week suits curing and storage.' },
  { name: 'Grapes', health: 81, ready: 58, risk: 'Medium', insight: 'Sugar levels rising. Watch humidity – fungal risk increases after rain.' },
  { name: 'Tomato', health: 74, ready: 85, risk: 'High', insight: 'Fast-ripening batch. Short transit window recommended to limit spoilage.' },
  { name: 'Wheat', health: 91, ready: 40, risk: 'Low', insight: 'Grain filling stage is healthy. Harvest window expected in a few weeks.' },
]

export const STATS = [
  { icon: 'Sprout', value: 120, suffix: '', label: 'Monitored farms' },
  { icon: 'Warehouse', value: 18, suffix: '', label: 'Storage facilities' },
  { icon: 'Route', value: 35, suffix: '', label: 'Supply chain routes' },
  { icon: 'Gauge', value: 87, suffix: '%', label: 'Avg. logistics efficiency' },
]

export const MARKET_CARDS = [
  { title: 'Market Trend', value: '+12.5%', note: 'Onion mandi price, last 7 days', data: [18,19,19,21,20,23,24] },
  { title: 'Crop Prices', value: '₹2,350/qtl', note: 'Sample Lasalgaon onion price', data: [22,21,23,24,23,25,24] },
  { title: 'Logistics Performance', value: '87%', note: 'On-time delivery, sample routes', data: [80,82,81,85,84,86,87] },
  { title: 'Storage Utilization', value: '68%', note: 'Across 18 sample facilities', data: [60,62,63,65,66,67,68] },
]

export const STAGES = [
  { icon: 'Sprout', name: 'Farm', status: 'Active', desc: 'Crop health and harvest readiness monitored.', more: 'Harvest Agent estimates readiness from crop condition indicators (sample values).' },
  { icon: 'Warehouse', name: 'Storage', status: 'Stable', desc: 'Capacity, inventory and spoilage risk tracked.', more: 'Storage Agent flags batches with rising spoilage risk and suggests sell-or-store.' },
  { icon: 'Truck', name: 'Transportation', status: 'Optimized', desc: 'Routes and delivery efficiency analysed.', more: 'Logistics Agent compares routes by time, cost and perishability.' },
  { icon: 'Store', name: 'Market', status: 'Rising', desc: 'Mandi prices and demand opportunities studied.', more: 'Market Agent compares mandi prices to guide timing of sales.' },
]

export const AGENTS = [
  { icon: 'Sprout', name: 'Harvest Agent', purpose: 'Monitors crop conditions and estimates harvest readiness.', status: 'Monitoring 120 farms', detail: 'Combines crop health, growth stage and weather inputs to estimate when each field cluster is ready to harvest.' },
  { icon: 'Warehouse', name: 'Storage Agent', purpose: 'Tracks storage capacity, inventory and spoilage risk.', status: 'Capacity 68%', detail: 'Watches utilisation, temperature and humidity per facility and raises alerts when spoilage risk climbs.' },
  { icon: 'Truck', name: 'Logistics Agent', purpose: 'Analyses transport routes and delivery efficiency.', status: 'Routes optimized', detail: 'Scores routes by distance, time and cargo sensitivity, then recommends the best dispatch plan.' },
  { icon: 'TrendingUp', name: 'Market Agent', purpose: 'Analyses mandi prices and market opportunities.', status: 'Trend +12.5%', detail: 'Reads price trends across markets to support sell-versus-store recommendations.' },
  { icon: 'CloudSun', name: 'Climate Risk Agent', purpose: 'Monitors weather conditions and agricultural risks.', status: 'Risk: Low', detail: 'Tracks rainfall, heat and humidity to warn about risks to crops, storage and transport.' },
]

const wave = (n, base, amp, seed) => Array.from({ length: n }, (_, i) => Math.round((base + Math.sin(i * 0.9 + seed) * amp + i * 0.08) * 10) / 10)
const label = (i, n) => (n <= 7 ? `D${i + 1}` : n === 30 ? `Day ${i * 5 + 1}` : `Wk ${i + 1}`)
const PTS = { 7: 7, 30: 6, 90: 12 }
export function getAnalytics(range) {
  const n = PTS[range]; const k = range === 7 ? 0 : range === 30 ? 2 : 4
  const health = Array.from({ length: n }, (_, i) => ({ t: label(i, range === 30 ? 30 : n), Onion: wave(n,86,3,k)[i], Grapes: wave(n,80,4,k+1)[i], Tomato: wave(n,74,5,k+2)[i] }))
  const price = Array.from({ length: n }, (_, i) => ({ t: label(i, range === 30 ? 30 : n), Onion: Math.round(wave(n,22,3,k)[i]*100), Grapes: Math.round(wave(n,48,5,k+1)[i]*100)/10*10, Tomato: Math.round(wave(n,16,4,k+2)[i]*100) }))
  const used = { 7: 68, 30: 72, 90: 64 }[range]
  const storage = [{ name: 'Used', value: used }, { name: 'Available', value: 100 - used }]
  const m = { 7: 0, 30: 3, 90: -2 }[range]
  const logistics = [{ r: 'Road A', v: 88+m }, { r: 'Road B', v: 82+m }, { r: 'Rail', v: 91+m-2 }, { r: 'Cold Chain', v: 94+m-4 }, { r: 'Local', v: 79+m }]
  return { health, price, storage, logistics }
}

export const WEATHER = { temp: 29, humidity: 54, rain: 6, risk: 'Low', impact: 'Conditions favour harvesting and drying. Low rainfall keeps spoilage and fungal pressure down.',
  forecast: [['Mon',30,'sun'],['Tue',29,'cloud'],['Wed',27,'rain'],['Thu',28,'cloud'],['Fri',31,'sun']] }
