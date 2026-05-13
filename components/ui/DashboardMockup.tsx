const kpiCards = [
  { label: 'Total Claims', value: '2,847', change: '+12.5%', up: true },
  { label: 'Resolved', value: '2,193', change: '+8.2%', up: true },
  { label: 'Pending', value: '436', change: '-3.1%', up: false },
  { label: 'Revenue', value: '$1.2M', change: '+22.4%', up: true },
]

const recentClaims = [
  { id: '#8821', type: 'Auto', status: 'Approved', amount: '$4,200' },
  { id: '#8820', type: 'Health', status: 'Review', amount: '$12,500' },
  { id: '#8819', type: 'Property', status: 'Pending', amount: '$8,750' },
]

const barHeights = [38, 62, 45, 78, 55, 88, 68, 82, 72, 94]

const statusStyles: Record<string, string> = {
  Approved: 'bg-emerald-500/15 text-emerald-400',
  Review: 'bg-amber-500/15 text-amber-400',
  Pending: 'bg-blue-500/15 text-blue-400',
}

export default function DashboardMockup() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-blue-500/30 blur-3xl rounded-3xl" />

      {/* Gradient highlighted border wrapper */}
      <div className="relative p-[1.5px] rounded-2xl bg-gradient-to-br from-blue-400/90 via-indigo-400/60 to-blue-600/90 shadow-[0_0_60px_rgba(59,130,246,0.45),0_25px_60px_rgba(0,0,0,0.5)]">
      <div className="relative bg-slate-900/95 backdrop-blur-sm rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-700/50">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-3">
            <div className="bg-slate-800/70 rounded-md h-6 px-3 flex items-center">
              <span className="text-slate-500 text-xs">app.insurflow.com/dashboard</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-slate-400 text-xs">Good morning, Sarah</p>
            <h3 className="text-white text-sm font-semibold">Claims Dashboard</h3>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-400 text-xs font-medium">Live</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {kpiCards.map((kpi) => (
            <div key={kpi.label} className="bg-slate-800/60 rounded-xl p-3">
              <p className="text-slate-400 text-xs mb-1">{kpi.label}</p>
              <p className="text-white text-sm font-bold">{kpi.value}</p>
              <p className={`text-xs mt-0.5 font-medium ${kpi.up ? 'text-emerald-400' : 'text-red-400'}`}>
                {kpi.change}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-slate-800/60 rounded-xl p-3 mb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-300 text-xs font-medium">Claims Volume</span>
            <span className="text-slate-500 text-xs">Last 10 months</span>
          </div>
          <div className="flex items-end gap-1 h-16">
            {barHeights.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600/60 to-blue-400/40 hover:from-blue-500/80 hover:to-blue-300/60 transition-colors"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-slate-400 text-xs font-medium mb-2.5">Recent Claims</p>
          <div className="space-y-1.5">
            {recentClaims.map((claim) => (
              <div
                key={claim.id}
                className="flex items-center justify-between bg-slate-800/40 rounded-lg px-3 py-2"
              >
                <span className="text-slate-400 text-xs font-mono">{claim.id}</span>
                <span className="text-slate-300 text-xs">{claim.type}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${statusStyles[claim.status]}`}>
                  {claim.status}
                </span>
                <span className="text-white text-xs font-medium">{claim.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}
