import SectionHeading from '@/components/ui/SectionHeading'
import { Activity, TrendingUp, Users, FileText } from 'lucide-react'

const kpiStats = [
  { label: 'Claims This Month', value: '1,284', delta: '+14%', icon: FileText, color: 'blue' },
  { label: 'Avg Resolution Time', value: '2.4 days', delta: '-31%', icon: Activity, color: 'emerald' },
  { label: 'Active Adjusters', value: '48', delta: '+6', icon: Users, color: 'violet' },
  { label: 'Payout Ratio', value: '68.2%', delta: '-2.1pp', icon: TrendingUp, color: 'amber' },
]

const tableRows = [
  { id: 'CLM-00291', policyholder: 'Marcus Webb', type: 'Auto', filed: 'May 10', adjuster: 'A. Patel', status: 'Approved', amount: '$6,800' },
  { id: 'CLM-00290', policyholder: 'Linda Torres', type: 'Health', filed: 'May 09', adjuster: 'J. Kim', status: 'In Review', amount: '$22,150' },
  { id: 'CLM-00289', policyholder: 'David Chen', type: 'Property', filed: 'May 09', adjuster: 'S. Moore', status: 'Pending', amount: '$14,300' },
  { id: 'CLM-00288', policyholder: 'Rachel Scott', type: 'Auto', filed: 'May 08', adjuster: 'A. Patel', status: 'Approved', amount: '$3,250' },
]

const statusStyle: Record<string, string> = {
  Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In Review': 'bg-amber-50 text-amber-700 border-amber-200',
  Pending: 'bg-blue-50 text-blue-700 border-blue-200',
}

const iconColors: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  violet: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-600',
}

const barData = [
  { month: 'Jan', claims: 820, resolved: 780 },
  { month: 'Feb', claims: 940, resolved: 870 },
  { month: 'Mar', claims: 760, resolved: 720 },
  { month: 'Apr', claims: 1100, resolved: 980 },
  { month: 'May', claims: 1284, resolved: 1100 },
]

export default function DashboardPreview() {
  const maxVal = 1400

  return (
    <section className="py-20 bg-white" id="dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Dashboard Preview"
          title="A command center for your entire operation"
          subtitle="Get a bird's-eye view of claims, performance metrics, and team activity — all in one intuitive interface."
        />

        <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 lg:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Claims Overview</h3>
              <p className="text-sm text-slate-500">May 2026 · Updated live</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-700 text-xs font-semibold">Live</span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {kpiStats.map(({ label, value, delta, icon: Icon, color }) => (
              <div key={label} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${iconColors[color]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                <p className="text-xl font-bold text-slate-900">{value}</p>
                <p className={`text-xs font-medium mt-0.5 ${delta.startsWith('-') && label !== 'Avg Resolution Time' ? 'text-red-500' : 'text-emerald-600'}`}>
                  {delta} vs last month
                </p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-900 mb-1">Monthly Volume</h4>
              <p className="text-xs text-slate-500 mb-5">Claims filed vs. resolved</p>
              <div className="flex items-end gap-2 h-32">
                {barData.map((d) => (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-0.5">
                    <div className="w-full flex items-end gap-0.5 h-28">
                      <div
                        className="flex-1 bg-blue-500 rounded-t-sm opacity-70"
                        style={{ height: `${(d.claims / maxVal) * 100}%` }}
                      />
                      <div
                        className="flex-1 bg-emerald-500 rounded-t-sm opacity-70"
                        style={{ height: `${(d.resolved / maxVal) * 100}%` }}
                      />
                    </div>
                    <span className="text-slate-400 text-xs">{d.month}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-3">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-500/70 inline-block" />Filed
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/70 inline-block" />Resolved
                </span>
              </div>
            </div>

            <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h4 className="text-sm font-semibold text-slate-900">Recent Claims</h4>
                <button className="text-xs text-blue-600 font-medium hover:text-blue-700">View all →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100">
                      {['Claim ID', 'Policyholder', 'Type', 'Adjuster', 'Status', 'Amount'].map((h) => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row) => (
                      <tr key={row.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-xs font-mono text-slate-500">{row.id}</td>
                        <td className="px-4 py-3 text-xs font-medium text-slate-900">{row.policyholder}</td>
                        <td className="px-4 py-3 text-xs text-slate-500">{row.type}</td>
                        <td className="px-4 py-3 text-xs text-slate-500">{row.adjuster}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${statusStyle[row.status]}`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-slate-900">{row.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
